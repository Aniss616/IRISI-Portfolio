import { expect, test } from '@playwright/test';
import { FEATURED_MODULES } from '../../src/data/modules.js';

test('overview card text fits at common widths in both themes', async ({ page }) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['light', 'dark']) {
    await page.addInitScript(value => localStorage.setItem('irisi.theme', value), theme);
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const cards = page.locator(width < 1024 ? '#filiere .lg\\:hidden .grid.gap-4 > div' : '#filiere [data-card] [data-flat]');
      await expect.poll(() => cards.count()).toBe(3);
      const fits = await cards.evaluateAll(nodes => nodes.every(node => {
        const content = node.querySelector('ul');
        return content && content.getBoundingClientRect().bottom <= node.getBoundingClientRect().bottom + 1;
      }));
      expect(fits, `${theme} at ${width}px`).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});

test('module quiz scores, explains, restarts, and resets on module navigation', async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/modules/${FEATURED_MODULES[0].slug}`);
  const quiz = page.getByRole('region', { name: 'Mini quiz' });
  for (let step = 0; step < 3; step += 1) {
    await quiz.getByRole('radio').nth(step === 1 ? 3 : step).check();
    await quiz.getByRole('button', { name: 'Valider' }).click();
    await expect(quiz.getByText(step === 1 ? 'Réponse incorrecte.' : 'Bonne réponse.')).toBeVisible();
    await expect(quiz.getByText(/est le sujet qui traite/)).toBeVisible();
    await quiz.getByRole('button', { name: step === 2 ? 'Score final' : 'Question suivante' }).click();
  }
  await expect(quiz.getByText('Score final : 2 / 3')).toBeVisible();
  await quiz.getByRole('button', { name: 'Recommencer' }).click();
  await expect(quiz.getByText('Question 1 / 3')).toBeVisible();
  await page.getByRole('link', { name: /Développement web front-end/ }).click();
  await expect(page.getByRole('region', { name: 'Mini quiz' }).getByText('Question 1 / 3')).toBeVisible();
});
