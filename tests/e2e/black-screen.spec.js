import { expect, test } from '@playwright/test';

test.setTimeout(60000);
const widths = [320, 400, 768, 1440];

function captureRuntimeExceptions(page) {
  const exceptions = [];
  page.on('pageerror', error => exceptions.push(error.message));
  return exceptions;
}

async function waitForPaintFrames(page) {
  await page.evaluate(async () => {
    for (let frame = 0; frame < 3; frame += 1) {
      await new Promise(requestAnimationFrame);
    }
  });
}

async function waitForHeroCanvasToPaint(page) {
  await page.waitForFunction(
    () => {
      const canvas = document.querySelector('main h1 canvas');
      const context = canvas?.getContext('2d');
      if (!context || !canvas.width || !canvas.height) return false;

      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let brightPixels = 0;
      for (let offset = 0; offset < pixels.length; offset += 16) {
        if (
          pixels[offset + 3] > 80 &&
          Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]) > 40
        ) {
          brightPixels += 1;
        }
      }
      return brightPixels / (pixels.length / 16) > 0.05;
    },
    null,
    { polling: 250, timeout: 15000 }
  );
}

async function measureViewportPixels(page, headingBounds) {
  const screenshot = await page.screenshot({
    path: test.info().title.includes('at 1440px') ? test.info().outputPath('home-desktop.png') : undefined
  });
  return page.evaluate(async ({ base64, bounds }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let litPixels = 0;
    let brightHeadingPixels = 0;
    const colors = new Set();
    for (let offset = 0; offset < pixels.length; offset += 4) {
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      if (Math.max(red, green, blue) > 32) litPixels += 1;
      colors.add(`${red >> 4},${green >> 4},${blue >> 4}`);
    }

    const left = Math.max(0, Math.floor(bounds.x));
    const top = Math.max(0, Math.floor(bounds.y));
    const right = Math.min(image.width, Math.ceil(bounds.x + bounds.width));
    const bottom = Math.min(image.height, Math.ceil(bounds.y + bounds.height));
    for (let y = top; y < bottom; y += 1) {
      for (let x = left; x < right; x += 1) {
        const offset = (y * image.width + x) * 4;
        if (pixels[offset + 3] > 128 && Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]) > 80) {
          brightHeadingPixels += 1;
        }
      }
    }

    return {
      width: image.width,
      height: image.height,
      litRatio: litPixels / (pixels.length / 4),
      colorCount: colors.size,
      brightHeadingPixels,
      brightHeadingRatio: brightHeadingPixels / ((right - left) * (bottom - top))
    };
  }, { base64: screenshot.toString('base64'), bounds: headingBounds });
}

async function expectHomeVisuallyPainted(page) {
  const navigation = page.getByRole('navigation', { name: 'Navigation principale' });
  const heading = page.getByRole('heading', { level: 1 });
  await expect(navigation).toBeVisible();
  await expect(heading).toBeVisible();
  await waitForPaintFrames(page);
  await waitForHeroCanvasToPaint(page);

  const headingBounds = await heading.boundingBox();
  expect(headingBounds).not.toBeNull();
  const pixels = await measureViewportPixels(page, headingBounds);
  expect(
    pixels.litRatio,
    `Expected visible page pixels in ${pixels.width}×${pixels.height}; received ${JSON.stringify(pixels)}`
  ).toBeGreaterThan(0.002);
  expect(pixels.colorCount, 'The viewport should not be a single uniform color').toBeGreaterThan(4);
  expect(
    pixels.brightHeadingRatio,
    `The main heading must occupy visible pixels in the captured viewport; received ${JSON.stringify(pixels)}`
  ).toBeGreaterThan(0.05);

  const layout = await page.evaluate(() => {
    const root = document.querySelector('#root');
    const mainHeading = document.querySelector('main h1');
    const bounds = mainHeading?.getBoundingClientRect();
    const ancestors = [];
    for (let node = mainHeading; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      ancestors.push({
        opacity: Number(style.opacity),
        visibility: style.visibility,
        display: style.display
      });
    }
    return {
      rootOpacity: Number(getComputedStyle(root).opacity),
      headingBounds: bounds ? { width: bounds.width, height: bounds.height } : null,
      ancestors
    };
  });

  expect(layout.rootOpacity, 'The React mount must remain visually present').toBeGreaterThan(0.99);
  expect(layout.headingBounds?.width).toBeGreaterThan(0);
  expect(layout.headingBounds?.height).toBeGreaterThan(0);
  expect(layout.ancestors.every(node => node.display !== 'none' && node.visibility === 'visible' && node.opacity > 0.99)).toBe(true);
  return pixels;
}

async function openHome(page, exceptions) {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await expectHomeVisuallyPainted(page);
  expect(exceptions).toEqual([]);
}

for (const width of widths) {
  test(`home page paints content at ${width}px in normal motion`, { tag: width === 320 ? '@smoke' : [] }, async ({ page }) => {
    const exceptions = captureRuntimeExceptions(page);
    await page.setViewportSize({ width, height: width <= 400 ? 844 : 900 });
    await openHome(page, exceptions);
  });
}

test('home page remains painted with reduced motion enabled', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openHome(page, exceptions);
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
});

test('home page remains painted when WebGL is unavailable', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContextWithoutWebGL(type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return getContext.call(this, type, ...args);
    };
  });
  await openHome(page, exceptions);
});

test('offscreen folder intro and its reveal stay scoped to the folder', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const folder = page.locator('#faq [data-mode="book"]');

  await expect.poll(() => folder.evaluate(node => getComputedStyle(node).opacity), { timeout: 15000 }).toBe('0');
  await expect(page.locator('#root')).toHaveCSS('opacity', '1');

  await page.locator('#faq').scrollIntoViewIfNeeded();
  await expect.poll(() => folder.evaluate(node => Number(getComputedStyle(node).opacity)), { timeout: 15000 }).toBe(1);
  await expect(page.locator('#root')).toHaveCSS('opacity', '1');
  expect(exceptions).toEqual([]);
});

test('WebGL is available for the supported rendering path when the browser provides it', async ({ page }) => {
  const exceptions = captureRuntimeExceptions(page);
  const supported = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    try {
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      return Boolean(context);
    } catch {
      return false;
    }
  });
  test.skip(!supported, 'This Chromium environment does not expose WebGL');

  await page.setViewportSize({ width: 1440, height: 900 });
  await openHome(page, exceptions);
});
