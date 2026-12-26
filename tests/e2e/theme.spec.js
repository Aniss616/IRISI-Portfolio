import { expect, test } from '@playwright/test';
import { FEATURED_MODULES } from '../../src/data/modules.js';

test.setTimeout(90000);
const toggle = page => page.getByRole('button', { name: 'Thème sombre' });
const currentTheme = page => page.locator('html').getAttribute('data-theme');
const themeIs = (page, theme) => expect(page.locator('html')).toHaveAttribute('data-theme', theme);

// The control is a two-state toggle, so tests reach a mode by clicking only when
// they are not already there, and assert the button reports the same state.
async function setTheme(page, mode) {
  if ((await currentTheme(page)) !== mode) await toggle(page).click();
  await themeIs(page, mode);
  await expect(toggle(page)).toHaveAttribute('aria-pressed', String(mode === 'dark'));
}

async function expectPainted(page, mode) {
  await page.locator('main h1').scrollIntoViewIfNeeded();
  await themeIs(page, mode);
  await expect(page.locator('body')).toHaveCSS('background-color', mode === 'light' ? 'rgb(253, 240, 213)' : 'rgb(0, 0, 0)');
  await expect.poll(() => page.locator('main h1 canvas').evaluate((canvas, mode) => {
    const ctx = canvas.getContext('2d');
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let matching = 0;
    let painted = 0;
    for (let index = 0; index < pixels.length; index += 4) {
      if (pixels[index + 3] < 200) continue;
      painted += 1;
      const brightness = (pixels[index] + pixels[index + 1] + pixels[index + 2]) / 3;
      if (mode === 'light' ? brightness < 150 : brightness > 150) matching += 1;
    }
    return painted > 100 && matching / painted > 0.5;
  }, mode)).toBe(true);
  expect(await page.locator('main h1').evaluate(node => {
    for (let ancestor = node; ancestor; ancestor = ancestor.parentElement) {
      const style = getComputedStyle(ancestor);
      if (Number(style.opacity) < 0.99 || style.display === 'none' || style.visibility !== 'visible') return false;
    }
    return true;
  })).toBe(true);
}

test('saved theme is applied before the application module executes', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irisi.theme', 'dark'));
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route('**/*', async route => {
    const url = route.request().url();
    if (route.request().resourceType() === 'script' && (/\/src\/main\.jsx/.test(url) || /\/assets\/index-.*\.js/.test(url))) await gate;
    await route.continue();
  });
  try {
    await page.goto('/', { waitUntil: 'commit' });
    await themeIs(page, 'dark');
    await expect(page.locator('#root')).toBeEmpty();
  } finally { release(); }
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
});

test('light is the first-visit default and the toggle flips both ways', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  // Light-first: a first visit ignores a dark system preference.
  await themeIs(page, 'light');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  await setTheme(page, 'dark');
  await setTheme(page, 'light');
  await setTheme(page, 'dark');
  // The control exposes a stable accessible name and a real toggle state.
  expect(await toggle(page).evaluate(node => node.getAttribute('title'))).toBe('Passer au thème clair');
});

test('the toggle is operable from the keyboard', async ({ page }) => {
  await page.goto('/');
  const control = toggle(page);
  await control.focus();
  await expect(control).toBeFocused();
  await expect(control).toHaveCSS('outline-style', 'solid');
  await control.press('Enter');
  await themeIs(page, 'dark');
  await control.press('Space');
  await themeIs(page, 'light');
});

test('selection survives refresh and module navigation; invalid storage falls back to light', { tag: '@smoke' }, async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  await setTheme(page, 'dark');
  expect(await page.evaluate(() => localStorage.getItem('irisi.theme'))).toBe('dark');
  await page.reload();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  await expectPainted(page, 'dark');
  await page.locator('#modules').scrollIntoViewIfNeeded();
  await page.locator('#modules summary').click();
  await page.locator('#modules details').getByRole('link', { name: FEATURED_MODULES[0].name, exact: true }).click();
  await themeIs(page, 'dark');
  await expect(page.getByText(FEATURED_MODULES[0].description)).toBeVisible();
  await page.goBack();
  await themeIs(page, 'dark');
  await page.evaluate(() => localStorage.setItem('irisi.theme', 'invalid'));
  await page.reload();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  await themeIs(page, 'light');
});

test('blocked storage keeps the theme control keyboard operable', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Denied'); } });
  });
  await page.goto('/');
  const control = toggle(page);
  await expect(control).toHaveAttribute('aria-pressed', 'false');
  await control.focus();
  await expect(control).toHaveCSS('outline-style', 'solid');
  await control.press('Enter');
  await themeIs(page, 'dark');
  expect(await page.evaluate(() => window.irisiTheme.getSnapshot())).toEqual({ preference: 'dark', resolved: 'dark' });
  // No persistence is promised without storage: the reload falls back to light.
  await page.reload();
  await expect(control).toHaveAttribute('aria-pressed', 'false');
  await themeIs(page, 'light');
  expect(errors).toEqual([]);
});

for (const width of [390, 1440]) {
  test(`visible themes and stable graphical hosts at ${width}px`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => { window.themeCanvases = [...document.querySelectorAll('canvas')]; });
    for (const mode of ['dark', 'light']) {
      await setTheme(page, mode);
      await expectPainted(page, mode);
      const contrast = await page.locator('main .body-light').first().evaluate(node => {
        const luminance = color => {
          const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(value => {
            const channel = value / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
          return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
        };
        const foreground = luminance(getComputedStyle(node).color);
        const background = luminance(getComputedStyle(document.body).backgroundColor);
        return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
      });
      expect(contrast).toBeGreaterThanOrEqual(4.5);
      await expect(page.locator('#faq [data-mode="book"]')).toHaveAttribute('data-theme', mode);
      expect(await page.evaluate(() => window.themeCanvases.every(canvas => canvas.isConnected))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const controlBounds = await toggle(page).boundingBox();
      expect(controlBounds.x).toBeGreaterThanOrEqual(0);
      expect(controlBounds.x + controlBounds.width).toBeLessThanOrEqual(width);
      if (testInfo.project.name === 'chromium-production') {
        await page.screenshot({ path: testInfo.outputPath(`${mode}-${width}.png`) });
      }
    }
    await page.locator('#faq').scrollIntoViewIfNeeded();
    const folder = page.getByRole('button', { name: 'Dossier FAQ IRISI' });
    await folder.focus();
    await folder.press('Space');
    await expect(folder).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#root')).toHaveCSS('opacity', '1');
    expect(errors).toEqual([]);
  });
}

test('HTML content and module links work without WebGL in both themes', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return ['webgl', 'webgl2', 'experimental-webgl'].includes(type) ? null : original.call(this, type, ...args);
    };
  });
  await page.goto('/');
  for (const mode of ['light', 'dark']) {
    await setTheme(page, mode);
    await expectPainted(page, mode);
    await page.locator('#modules').scrollIntoViewIfNeeded();
    await expect(page.locator('#modules').getByRole('list', { name: 'Modules disponibles' })).toBeVisible();
    await expect(page.locator('#modules').getByRole('link', { name: FEATURED_MODULES[0].name, exact: true }).first()).toBeVisible();
  }
  expect(errors).toEqual([]);
});
