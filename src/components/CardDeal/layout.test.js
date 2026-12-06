import test from 'node:test';
import assert from 'node:assert/strict';
import { cellCenter, computeDeckLayout } from './layout.js';

test('stacks cards right of the panel centre and keeps them inside it', () => {
  const layout = computeDeckLayout({ width: 1200, height: 900, count: 3 });
  const cells = [0, 1, 2].map(i => cellCenter(layout, i));

  assert.equal(new Set(cells.map(c => c.x)).size, 1);
  assert.ok(cells[0].x > 0, 'deck sits in the right column');
  assert.ok(cells[0].y < cells[1].y && cells[1].y < cells[2].y, 'stacked downwards');
  assert.ok(cells[0].y - layout.h / 2 >= -450, 'top card inside the panel');
  assert.ok(cells[2].y + layout.h / 2 <= 450, 'bottom card inside the panel');
});

test('centres the stack full width on phones and gives no horizontal overflow', () => {
  const layout = computeDeckLayout({ width: 390, height: 844, count: 3 });

  assert.equal(layout.centerX, 0);
  assert.ok(layout.w <= 390 * 0.9);
  assert.ok(layout.top - layout.h / 2 >= -422);
  assert.ok(layout.top + layout.totalH - layout.h / 2 <= 422);
});
