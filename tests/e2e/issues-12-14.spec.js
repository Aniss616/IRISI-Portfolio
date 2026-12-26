import { expect, test } from '@playwright/test';
import { FEATURED_MODULES } from '../../src/data/modules.js';

test('overview card text fits at common widths in both themes', async ({ page }) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['light', 'dark']) {
    await page.goto('/');
    await page.evaluate(value => localStorage.setItem('irisi.theme', value), theme);
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/fr/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      for (const lang of ['fr', 'en']) {
        if (lang === 'en') await page.getByRole('button', { name: 'Passer en anglais' }).click();
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await page.evaluate(() => document.fonts.ready);
        const cards = page.locator(width < 1024 ? '#filiere .lg\\:hidden .grid.gap-4 > div' : '#filiere [data-card] [data-flat]');
        await expect.poll(() => cards.count()).toBe(3);
        const fits = await cards.evaluateAll(nodes => nodes.every(node => {
          const content = node.querySelector('ul');
          const heading = node.querySelector('h3');
          const rect = node.getBoundingClientRect();
          return rect.width > 0 && heading.getBoundingClientRect().top >= rect.top - 1 &&
            node.scrollWidth <= node.clientWidth + 1 &&
            content && content.getBoundingClientRect().bottom <= node.getBoundingClientRect().bottom + 1;
        }));
        expect(fits, `${lang} ${theme} at ${width}px`).toBe(true);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      }
    }
  }
});

test('module quiz scores, explains, restarts, and resets on module navigation', async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/modules/${FEATURED_MODULES[0].slug}`);
  const open = page.getByRole('button', { name: 'Ouvrir le quiz' });
  await open.click();
  const quiz = page.getByRole('dialog', { name: "Quiz d'exercice" });
  for (let step = 0; step < 5; step += 1) {
    const radios = quiz.getByRole('radio');
    const correct = await radios.first().evaluate(input => input.parentElement.textContent.trim());
    await radios.nth(step === 1 ? 3 : 0).check();
    await quiz.getByRole('button', { name: 'Valider' }).click();
    await expect(quiz.getByText(step === 1 ? 'Réponse incorrecte.' : 'Bonne réponse.')).toBeVisible();
    await expect(quiz.getByText('Réponse correcte : ' + correct, { exact: true })).toBeVisible();
    await quiz.getByRole('button', { name: step === 4 ? 'Score final' : 'Question suivante' }).click();
  }
  await expect(quiz.getByText('Score final : 4 / 5')).toBeVisible();
  await quiz.getByRole('button', { name: 'Refaire le quiz' }).click();
  await expect(quiz.getByText('Question 1 / 5')).toBeVisible();
  await expect(quiz.getByRole('radio', { checked: true })).toHaveCount(0);
  await quiz.getByRole('radio').first().check();
  await page.keyboard.press('Escape');
  await page.getByRole('link', { name: /Développement web front-end/ }).click();
  await open.click();
  await expect(quiz.getByText('Question 1 / 5')).toBeVisible();
  await expect(quiz.getByRole('radio', { checked: true })).toHaveCount(0);
});

test('mobile quiz preserves edits, disclosure and results across languages', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem('irisi.theme', 'dark'));
  await page.goto(`/fr/modules/${FEATURED_MODULES[0].slug}`);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const toggle = page.getByRole('region', { name: 'Mini quiz' }).getByRole('button');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  const panel = page.locator(`[id="${await toggle.getAttribute('aria-controls')}"]`);
  await expect(panel).toHaveCount(1);
  await expect(panel).toBeHidden();
  await toggle.press('Enter');
  await expect(panel).toBeVisible();
  const button = name => panel.getByRole('button', { name, exact: true });
  const radios = panel.getByRole('radio');
  await radios.last().check();
  await button('Valider').click();
  await button('Question suivante').click();
  await radios.first().check();
  await button('Passer en anglais').click();
  await expect(panel.getByText('Question 2 / 5')).toBeVisible();
  await expect(panel.getByRole('radio', { name: /Because the server/ })).toBeChecked();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toBeHidden();
  await expect(radios).toHaveCount(0);
  await page.getByRole('button', { name: 'Switch to French' }).click();
  await expect(panel).toHaveCount(1);
  await expect(panel).toBeHidden();
  await toggle.press('Space');
  await expect(radios.first()).toBeChecked();
  await button('Passer en anglais').click();
  await button('Previous').click();
  await expect(radios.last()).toBeChecked();
  await radios.first().check();
  await button('Submit').click();
  await button('Next question').click();
  await expect(radios.first()).toBeChecked();
  for (let step = 2; step <= 5; step++) {
    if (step > 2) await radios.first().check();
    await button('Submit').click();
    await button(step === 5 ? 'Final score' : 'Next question').click();
  }
  await expect(panel.getByText('Final score : 5 / 5')).toBeVisible();
  await button('Switch to French').click();
  await expect(panel.getByText('Score final : 5 / 5')).toBeVisible();
});

test('direct English module returns below the fixed header through history', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/en/modules/${FEATURED_MODULES[0].slug}`);
  const link = page.getByRole('link', { name: '← Featured modules' });
  await expect(link).toHaveAttribute('href', '/en/#modules');
  await link.click();
  const checkAnchor = async () => {
    await expect(page).toHaveURL(/\/en\/#modules$/);
    await expect.poll(() => page.locator('#modules').evaluate(section => {
      const top = section.getBoundingClientRect().top;
      return top >= document.querySelector('header').getBoundingClientRect().bottom &&
        Math.abs(top - parseFloat(getComputedStyle(section).scrollMarginTop)) <= 1;
    })).toBe(true);
  };
  await checkAnchor();
  await page.goBack();
  await expect(link).toBeVisible();
  await page.goForward();
  await checkAnchor();
  await expect(page.getByRole('button', { name: 'IRISI FAQ folder' })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Switch to French' })).toHaveAttribute('title', 'Switch to French');
  for (const name of ['Instagram', 'LinkedIn', 'YouTube']) {
    const icon = page.locator('#club').getByRole('link', { name }).locator('svg');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon).toHaveAttribute('focusable', 'false');
  }
});
