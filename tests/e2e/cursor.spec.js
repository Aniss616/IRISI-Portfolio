import { expect, test } from '@playwright/test';

const layer = page => page.locator('.cursor-layer');
const state = page => layer(page).getAttribute('data-state');

async function moveTo(page, x, y) {
  await page.mouse.move(x, y);
  // The engine writes the transform inside one animation frame.
  await expect(layer(page)).toHaveAttribute('data-visible', 'true');
}

test('replaces the system pointer on a fine pointer', async ({ page }) => {
  await page.goto('/');
  await moveTo(page, 620, 700);

  await expect(page.locator('html')).toHaveAttribute('data-custom-cursor', 'on');
  await expect(page.locator('body')).toHaveCSS('cursor', 'none');
  await expect(layer(page)).toHaveCSS('opacity', '1');

  // The caret sits exactly on the pointer.
  const offset = await layer(page).evaluate(node => {
    const [, x, y] = node.style.transform.match(/translate3d\(([-\d.]+)px, ([-\d.]+)px/) ?? [];
    return { x: Number(x), y: Number(y) };
  });
  expect(offset).toEqual({ x: 620, y: 700 });
});

test('quiz modal restores the native pointer and returns to the custom cursor after closing', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/fr/modules/developpement-web-front-end');
  await moveTo(page, 180, 700);
  await expect(page.locator('body')).toHaveCSS('cursor', 'none');

  let open = page.getByRole('button', { name: 'Ouvrir le quiz' });
  await open.click();
  let dialog = page.getByRole('dialog', { name: "Quiz d'exercice" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveJSProperty('open', true);

  const cursorAt = locator => locator.evaluate(node => getComputedStyle(node).cursor);
  expect(await cursorAt(dialog)).toBe('auto');
  const firstAnswer = dialog.getByRole('radio').first();
  expect(await cursorAt(firstAnswer)).toBe('pointer');
  await firstAnswer.check();
  await expect(firstAnswer).toBeChecked();
  await dialog.getByRole('button', { name: 'Valider' }).click();
  await dialog.getByRole('button', { name: 'Question suivante' }).click();
  await dialog.getByRole('button', { name: 'Précédent' }).click();
  await expect(dialog.getByText('Question 1 / 5')).toBeVisible();

  await dialog.getByRole('button', { name: 'Passer en anglais' }).click();
  await expect(page).toHaveURL(/\/en\/modules\/developpement-web-front-end$/);
  open = page.getByRole('button', { name: 'Open the quiz' });
  dialog = page.getByRole('dialog', { name: 'Exercise quiz' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('radio').first()).toBeChecked();
  expect(await cursorAt(dialog)).toBe('auto');
  expect(await cursorAt(dialog.getByRole('button', { name: 'Next question' }))).toBe('pointer');
  expect(await cursorAt(dialog.getByRole('button', { name: 'Close' }))).toBe('pointer');
  expect(await cursorAt(dialog.getByRole('button', { name: 'Switch to French' }))).toBe('pointer');

  await dialog.getByRole('button', { name: 'Next question' }).click();
  expect(await cursorAt(dialog.getByRole('button', { name: 'Submit' }))).toBe('pointer');
  for (let question = 1; question < 5; question += 1) {
    const radio = dialog.getByRole('radio').first();
    if (!(await radio.isChecked())) await radio.check();
    await dialog.getByRole('button', { name: 'Submit' }).click();
    await dialog.getByRole('button', {
      name: question === 4 ? 'Final score' : 'Next question',
    }).click();
  }
  await expect(dialog.getByText('Final score : 5 / 5')).toBeVisible();
  await dialog.getByRole('button', { name: 'Retake the quiz' }).click();
  await expect(dialog.getByText('Question 1 / 5')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('body')).toHaveCSS('cursor', 'none');
  await moveTo(page, 180, 700);
  await expect(layer(page)).toHaveCSS('opacity', '1');

  await open.focus();
  await page.keyboard.press('Enter');
  dialog = page.getByRole('dialog', { name: 'Exercise quiz' });
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
  await expect(open).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('body')).toHaveCSS('cursor', 'none');
  expect(box).not.toBeNull();
  await expect(layer(page)).toHaveCSS('opacity', '1');
});

test('keeps the system pointer when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.mouse.move(200, 200);
  await page.waitForTimeout(200);

  // No replaced pointer, and the native cursor is left alone.
  await expect(page.locator('html')).not.toHaveAttribute('data-custom-cursor', 'on');
  await expect(page.locator('body')).not.toHaveCSS('cursor', 'none');
  await expect(layer(page)).toHaveCSS('opacity', '0');
});

test('mirrors the affordance each target declares', async ({ page }) => {
  await page.goto('/');

  // A link the visitor actually meets.
  await page.locator('.pill').first().hover();
  await expect.poll(() => state(page)).toBe('link');

  await page.locator('main .body-light').first().hover();
  await expect.poll(() => state(page)).toBe('default');

  // Components stay in charge of their own affordances by declaring a CSS
  // cursor; the caret mirrors the computed value. Probes keep this independent
  // of the carousel, whose posters are gated on remote fonts.
  const probes = [
    ['dragging', 'grabbing'],
    ['hover-open', 'zoom-in'],
    ['hover-close', 'zoom-out'],
    ['carousel', 'grab'],
    ['inline', 'grab'],
    ['plain', 'default']
  ];
  await page.evaluate(list => {
    const fill = 'width:100%;height:100%';
    const build = {
      dragging: () => `<div data-dragging style="${fill}"></div>`,
      'hover-open': () => `<div data-hover="open" style="${fill}"></div>`,
      'hover-close': () => `<div data-hover="close" style="${fill}"></div>`,
      carousel: () => `<div aria-roledescription="carousel" style="${fill}"></div>`,
      inline: () => `<div style="${fill};cursor:grab"></div>`,
      plain: () => `<div style="${fill}"></div>`
    };
    for (const [index, [name]] of list.entries()) {
      const host = document.createElement('div');
      host.dataset.probe = name;
      host.style.cssText = `position:fixed;left:80px;top:${120 + index * 60}px;width:140px;height:44px;z-index:70`;
      host.innerHTML = build[name]();
      document.body.append(host);
    }
  }, probes);

  for (const [name, expected] of probes) {
    const box = await page.locator(`[data-probe="${name}"] > div`).boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(() => state(page)).toBe(expected);
  }
});

test('does no work once the pointer stops', async ({ page }) => {
  await page.goto('/');
  await moveTo(page, 300, 300);
  await page.mouse.move(420, 260);

  // Every move may repaint the layer; while the pointer is still, the engine
  // must schedule nothing at all. Counting style writes proves it directly.
  const writes = await page.evaluate(async () => {
    const node = document.querySelector('.cursor-layer');
    let count = 0;
    const observer = new MutationObserver(() => { count += 1; });
    observer.observe(node, { attributes: true, attributeFilter: ['style'] });
    await new Promise(resolve => setTimeout(resolve, 800));
    observer.disconnect();
    return count;
  });

  expect(writes).toBe(0);
});

test('shows the held state while the folder is dragged', async ({ page }) => {
  await page.goto('/');
  await page.locator('#faq').scrollIntoViewIfNeeded();
  // The FAQ folder is always rendered, unlike the font-gated carousel posters.
  // Dragging begins on a folder item, not on the empty folder surface.
  await page.locator('#faq [role="button"]').first().click();
  const item = page.locator('#faq [data-folder-item]').first();
  await expect(item).toBeVisible();
  const box = await item.boundingBox();
  const centre = { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) };

  await page.mouse.move(centre.x, centre.y);
  await expect.poll(() => state(page)).toBe('grab');

  await page.mouse.down();
  await page.mouse.move(centre.x + 24, centre.y + 12, { steps: 4 });
  await expect.poll(() => state(page)).toBe('grabbing');

  await page.mouse.up();
  await expect.poll(() => state(page)).toBe('grab');
});
