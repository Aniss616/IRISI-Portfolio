import test from 'node:test';
import assert from 'node:assert/strict';
import { backPath, measureFolder, placeFlap } from './geometry.js';

test('measures the flap folder and its paper geometry', () => {
  const geometry = measureFolder(false, 1, 0, false, 'right');
  assert.equal(geometry.w, 224);
  assert.equal(geometry.h, 176);
  assert.equal(geometry.tabH, 20);
  assert.equal(geometry.frontTop, 72.8);
  assert.equal(geometry.docW, 120.96000000000001);
});

test('keeps flap placement within the existing rest layout', () => {
  const geometry = measureFolder(false, 1, 0, false, 'right');
  const position = placeFlap(0, 3, 'rest', 'spread', geometry, null);
  assert.deepEqual(position, { x: 147.84, y: 117.2144, z: 0, r: 3, ry: 0, s: 1 });
});

test('creates the same closed folder path geometry', () => {
  const geometry = measureFolder(false, 1, 0, false, 'right');
  const path = backPath(geometry);
  assert.match(path, /^M 0 /);
  assert.match(path, / Z$/);
  assert.ok(path.includes(`${geometry.tabX - geometry.shoulder}`));
});
