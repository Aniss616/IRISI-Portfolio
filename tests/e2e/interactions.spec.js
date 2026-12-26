import { expect, test } from '@playwright/test';
import { FAQ, PROFILES, QUIZ } from '../../src/data/program.js';

function captureRuntimeExceptions(page) {
  const exceptions = [];
  page.on('pageerror', error => exceptions.push(error.message));
  return exceptions;
}

test('FAQ folder opens with the keyboard and closes on an outside click', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.goto('/#faq');

  const section = page.locator('#faq');
  const folder = section.getByRole('button', { name: 'Dossier FAQ IRISI' });
  await expect(folder).toHaveAttribute('aria-expanded', 'false');
  await folder.focus();
  await folder.press('Space');
  await expect(folder).toHaveAttribute('aria-expanded', 'true');
  await expect(section.getByRole('heading', { name: FAQ[0].q })).toBeVisible();

  await section.getByText(/Cinq réponses tirées/).click();
  await expect(folder).toHaveAttribute('aria-expanded', 'false');
  expect(exceptions).toEqual([]);
});

test('FlexCarousel responds to keyboard and pointer input and respects reduced motion', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('http://127.0.0.1:4174/tests/e2e/fixtures/components.html');

  const carousel = page.getByRole('region', { name: 'Image carousel' });
  await expect(carousel).toBeVisible();
  await expect(carousel).toHaveAttribute('tabindex', '0');
  const liveStatus = carousel.locator('[aria-live="polite"]');
  await expect(liveStatus).toContainText('of 3');
  const initialStatus = await liveStatus.textContent();

  await carousel.focus();
  await carousel.press('ArrowRight');
  await expect.poll(() => liveStatus.textContent()).not.toBe(initialStatus);

  const afterKeyboard = await liveStatus.textContent();
  const bounds = await carousel.boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds.x + bounds.width * 0.75, bounds.y + bounds.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.2, bounds.y + bounds.height * 0.5, { steps: 8 });
  await page.mouse.up();
  await expect.poll(() => liveStatus.textContent()).not.toBe(afterKeyboard);

  const caption = carousel.locator('div[aria-hidden="true"]');
  await expect(caption).toBeVisible();
  await expect.poll(() => caption.evaluate(node => getComputedStyle(node).animationName)).toBe('none');
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
  expect(exceptions).toEqual([]);
});

test('OrientationQuiz can be completed and persists its result', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.goto('http://127.0.0.1:4174/tests/e2e/fixtures/components.html');
  const quiz = page.getByRole('region', { name: 'Orientation quiz' });

  for (const question of QUIZ) {
    const answer = question.options.find(option => option.profile === 'reseau');
    await quiz.getByRole('button', { name: answer.label }).click();
  }

  await expect(quiz.getByRole('heading', { name: PROFILES.reseau.metier })).toBeVisible();
  const savedResult = await page.evaluate(() => JSON.parse(localStorage.getItem('irisi.profil')));
  expect(savedResult.key).toBe('reseau');
  await quiz.getByRole('button', { name: 'Refaire le test' }).click();
  await expect(quiz.getByRole('heading', { name: QUIZ[0].q })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('irisi.profil'))).toBeNull();
  expect(exceptions).toEqual([]);
});

test('light and dark Folder variants retain distinct theme tokens', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.goto('http://127.0.0.1:4174/tests/e2e/fixtures/components.html');

  const themes = page.getByRole('region', { name: 'Folder theme variants' });
  const lightRoot = themes.locator('[data-theme="light"]');
  const darkRoot = themes.locator('[data-theme="dark"]');
  await expect(lightRoot).toHaveAttribute('data-theme', 'light');
  await expect(darkRoot).toHaveAttribute('data-theme', 'dark');
  const lightGround = await lightRoot.evaluate(node => getComputedStyle(node).getPropertyValue('--folder-ground'));
  const darkGround = await darkRoot.evaluate(node => getComputedStyle(node).getPropertyValue('--folder-ground'));
  expect(lightGround).not.toBe(darkGround);
  expect(exceptions).toEqual([]);
});
