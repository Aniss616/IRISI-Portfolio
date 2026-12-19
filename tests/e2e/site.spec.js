import { expect, test } from '@playwright/test';
import { FEATURED_MODULES } from '../../src/data/modules.js';

function captureRuntimeExceptions(page) {
  const exceptions = [];
  page.on('pageerror', error => exceptions.push(error.message));
  return exceptions;
}

test('home page renders its main content without runtime exceptions', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(/Cycle ingénieur/)).toBeVisible();
  await expect(page.locator('#modules')).toHaveCount(1);
  expect(exceptions).toEqual([]);
});

test('module routes support internal navigation, back, forward, and refresh', { tag: '@smoke' }, async ({ page }) => {
  // Two full page loads plus the WebGL backdrop take far longer on a GPU-less CI
  // runner than locally. On 2026-12-06 the history assertions never got a fair
  // chance: the run reached this point with only a few seconds of the default 30s
  // budget left, so the URL poll was cut off by the test timeout rather than its
  // own 7s budget. The assertions are unchanged; only the budget is.
  test.setTimeout(90000);
  const exceptions = captureRuntimeExceptions(page);
  const module = FEATURED_MODULES[0];
  const modulePath = `/modules/${module.slug}`;

  await page.goto(modulePath);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(module.description)).toBeVisible();
  await page.reload();
  await expect(page.getByText(module.description)).toBeVisible();

  await page.getByRole('link', { name: '← Modules à la une' }).click();
  await expect(page).toHaveURL(/\/#modules$/);
  await expect(page.locator('#modules')).toBeInViewport();

  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${modulePath}/?$`));
  await expect(page.getByText(module.description)).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(/\/#modules$/);
  expect(exceptions).toEqual([]);
});

test('module detail fits one screen and keeps the home section index off it', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  const module = FEATURED_MODULES[0];

  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto(`/modules/${module.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText(module.description)).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollHeight <= innerHeight)).toBe(true);
  }

  expect(exceptions).toEqual([]);
});

test('mobile navigation works and the page fits common viewport widths', { tag: '@smoke' }, async ({ page }) => {
  test.setTimeout(90000);
  const exceptions = captureRuntimeExceptions(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const navigation = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(navigation).toBeVisible();
  await navigation.getByRole('link', { name: 'FAQ' }).click();
  await expect(page).toHaveURL(/#faq$/);
  await expect(page.locator('#faq')).toBeInViewport();

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  expect(exceptions).toEqual([]);
});

test('navigation tracks the scroll position and stays clickable at every width', { tag: '@smoke' }, async ({ page }) => {
  test.setTimeout(120000);
  const exceptions = captureRuntimeExceptions(page);
  const navigation = page.getByRole('navigation', { name: 'Navigation principale' });

  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(navigation).toHaveCount(1);

    // Scrolling the page marks the section and keeps its entry fully on screen.
    await page.evaluate(() => document.getElementById('admission').scrollIntoView());
    const current = navigation.getByRole('link', { name: 'Admission' });
    // Use expect.poll to wait for the scroll handler (RAF-based) to update aria-current
    await expect.poll(() => current.getAttribute('aria-current')).toBe('location');
    await expect(current).toBeInViewport({ ratio: 1 });

    // A real pointer click must reach the link, not an overlay or the theme toggle.
    await navigation.getByRole('link', { name: 'Modules' }).click();
    await expect(page).toHaveURL(/#modules$/);
    await expect(page.locator('#modules')).toBeInViewport();
  }

  expect(exceptions).toEqual([]);
});

test('home content and module links remain usable when WebGL is unavailable', { tag: '@smoke' }, async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContextWithoutWebGL(type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return getContext.call(this, type, ...args);
    };
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const modules = page.locator('#modules');
  await modules.scrollIntoViewIfNeeded();
  const list = page.getByRole('list', { name: 'Modules disponibles' });
  await expect(list).toBeVisible();
  await list.getByRole('link', { name: FEATURED_MODULES[0].name }).click();
  await expect(page).toHaveURL(new RegExp(`/modules/${FEATURED_MODULES[0].slug}/?$`));
  await expect(page.getByText(FEATURED_MODULES[0].description)).toBeVisible();
  expect(exceptions).toEqual([]);
});

test('hero "Découvrir la filière" lands on the fully dealt cards', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  await page.getByRole('link', { name: 'Découvrir la filière' }).click();

  await expect(page).toHaveURL(/#filiere-cartes$/);
  await expect(page.locator('#filiere [data-card]').last()).toBeInViewport();
  expect(exceptions).toEqual([]);
});

test('the dot-matrix loader only appears when a page chunk is slow', async ({ page }) => {
  const module = FEATURED_MODULES[0];

  // Slow down the lazily loaded module chunk so the fallback has to surface.
  let release;
  const slowChunk = new Promise(resolve => { release = resolve; });
  await page.route('**/assets/ModulePage-*.js', async route => {
    await slowChunk;
    await route.continue();
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  const loader = page.getByRole('status');
  await expect(loader).toHaveCount(0);

  const modules = page.locator('#modules');
  await modules.scrollIntoViewIfNeeded();
  await page.getByRole('list', { name: 'Modules disponibles' })
    .getByRole('link', { name: module.name })
    .click();

  await expect(loader).toBeVisible();
  await expect(loader).toContainText('Chargement de la page');

  release();
  await expect(page.getByText(module.description)).toBeVisible();
  await expect(loader).toHaveCount(0);
});
