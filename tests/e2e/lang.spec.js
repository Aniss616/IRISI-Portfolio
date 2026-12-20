import { expect, test } from '@playwright/test';
import { findModule } from '../../src/data/modules.js';
import { TRANSLATIONS } from '../../src/data/translations.js';

test('document title and description follow the active language', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('irisi-lang', 'fr'));
  await page.goto('/');
  await expect(page).toHaveTitle(TRANSLATIONS.fr.meta.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    TRANSLATIONS.fr.meta.description,
  );

  await page.getByRole('button', { name: 'Passer en anglais' }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page).toHaveTitle(TRANSLATIONS.en.meta.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    TRANSLATIONS.en.meta.description,
  );
});

test('language toggle keeps the current section and moves to the English route', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();

  await page.evaluate(() => window.scrollTo(0, 1800));
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(1000);

  await page.getByRole('button', { name: 'Passer en anglais' }).click();

  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await expect(
    page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Program' })
  ).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});

test('English routes keep their prefix on module navigation and detail content', async ({ page }) => {
  const module = findModule('developpement-web-back-end', 'en');
  await page.addInitScript(() => window.localStorage.setItem('irisi-lang', 'fr'));
  await page.goto('/en/');

  await expect(page.getByText(/Engineering Cycle/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Switch to French' })).toBeVisible();

  const moduleLink = page.locator('#modules').getByRole('link', { name: module.name, exact: true }).first();
  await expect(moduleLink).toHaveAttribute('href', `/en/modules/${module.slug}`);
  await moduleLink.evaluate(element => element.click());

  await expect(page).toHaveURL(new RegExp(`/en/modules/${module.slug}$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByText(module.description)).toBeVisible();
  await expect(page.getByRole('link', { name: '← Featured modules' })).toBeVisible();

  await page.getByRole('link', { name: '← Featured modules' }).click();
  await expect(page).toHaveURL(/\/en\/#modules$/);
});
