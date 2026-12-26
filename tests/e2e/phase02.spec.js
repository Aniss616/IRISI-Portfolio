import { expect, test } from '@playwright/test';
import { FEATURED_MODULES } from '../../src/data/modules.js';

for (const failure of ['canvas export', 'canvas context', 'fonts pending', 'image decoding']) {
  test(`module links survive ${failure}`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width: 320, height: 844 });
    await page.addInitScript(failure => {
      if (failure === 'canvas export') HTMLCanvasElement.prototype.toDataURL = () => { throw new Error('Export failed'); };
      if (failure === 'canvas context') {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          if (type === '2d' && this.width === 720 && this.height === 960) return null;
          return original.call(this, type, ...args);
        };
      }
      if (failure === 'fonts pending') document.fonts.load = () => new Promise(() => {});
      if (failure === 'image decoding') {
        const original = HTMLCanvasElement.prototype.toDataURL;
        HTMLCanvasElement.prototype.toDataURL = function (...args) {
          return this.width === 720 ? 'data:image/jpeg;base64,invalid' : original.apply(this, args);
        };
      }
    }, failure);
    await page.goto('/#modules');
    const section = page.locator('#modules');
    // Poster generation waits for remote fonts; keep recovery assertions
    // independent of the shorter default interaction timeout.
    await expect(section.locator('[data-posters]')).toHaveAttribute('data-posters',
      failure === 'fonts pending' ? 'pending' : failure === 'image decoding' ? 'ready' : 'error', { timeout: 20000 });
    const links = section.getByRole('list', { name: 'Modules disponibles' });
    await expect(links).toBeVisible();
    if (failure === 'image decoding') await expect(section.getByRole('region', { name: 'Carrousel d’images' })).toBeVisible();
    for (const module of FEATURED_MODULES) {
      await expect(links.getByRole('link', { name: module.name, exact: true })).toHaveAttribute('href', `/modules/${module.slug}`);
    }
    await links.getByRole('link', { name: FEATURED_MODULES.at(-1).name, exact: true }).click();
    await expect(page.getByText(FEATURED_MODULES.at(-1).description)).toBeVisible();
    expect(errors).toEqual([]);
  });
}

for (const width of [320, 390, 768, 1440]) {
  test(`open FAQ fits ${width}px`, async ({ page }, testInfo) => {
    test.setTimeout(60000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#faq');
    const section = page.locator('#faq');
    const button = section.getByRole('button', { name: 'Dossier FAQ IRISI' });
    await button.focus();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await button.press('Space');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    const root = section.locator('[data-mode="book"]');
    await expect(root).toHaveCSS('opacity', '1');
    // Wait for the spring to settle using its rendered state, not a timer.
    let previous = null;
    await expect.poll(async () => {
      const current = await root.locator('[data-folder-item]').evaluateAll(cards => cards.map(card => {
        const bounds = card.getBoundingClientRect();
        return [bounds.x, bounds.y, bounds.width, bounds.height];
      }).flat());
      const settled = previous && current.every((value, index) => Math.abs(value - previous[index]) < 0.5);
      previous = current;
      return Boolean(settled);
    }).toBe(true);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await root.locator('[data-folder-item]').evaluateAll(cards => cards.every(card => {
      const bounds = card.getBoundingClientRect();
      return bounds.left >= 0 && bounds.right <= innerWidth;
    }))).toBe(true);
    expect(await root.evaluate(node => {
      for (let ancestor = node; ancestor; ancestor = ancestor.parentElement) {
        const style = getComputedStyle(ancestor);
        if (Number(style.opacity) < 0.99 || style.visibility !== 'visible' || style.display === 'none') return false;
      }
      return true;
    })).toBe(true);
    const clip = await section.evaluate(node => {
      const bounds = node.getBoundingClientRect();
      return { x: bounds.x + scrollX, y: bounds.y + scrollY, width: bounds.width, height: bounds.height };
    });
    await page.screenshot({ path: testInfo.outputPath(`faq-${width}.png`), fullPage: true, clip, animations: 'disabled' });
    await button.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(errors).toEqual([]);
  });
}

test('keyboard bypass, HTML module links and reactive reduced motion', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Aller au contenu' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await skip.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await page.locator('#modules').scrollIntoViewIfNeeded();
  const summary = page.locator('#modules summary');
  await expect(summary).toBeVisible();
  await summary.focus();
  await summary.press('Enter');
  const links = page.locator('#modules details a');
  await expect(links).toHaveCount(8);
  await links.first().click();
  await expect(page).toHaveURL(new RegExp(`/modules/${FEATURED_MODULES[0].slug}$`));
  await page.goBack();
  await expect(page.locator('#modules')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
});
