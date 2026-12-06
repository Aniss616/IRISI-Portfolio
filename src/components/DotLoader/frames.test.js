import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_OPACITY,
  FRAME_MASKS,
  FRAME_SEQUENCE,
  SETTLED_OPACITY,
  frameIntervalMs,
  opacityAt
} from './frames.js';

test('keeps every mask exactly one 5x5 grid', () => {
  for (const mask of FRAME_MASKS) {
    assert.match(mask, /^[.oxc]{25}$/);
  }
});

test('fills the grid from the bottom row up', () => {
  // Row 0 is the top: frame 0 lights only the bottom row.
  assert.equal(opacityAt(0, 20), SETTLED_OPACITY);
  assert.equal(opacityAt(0, 0), BASE_OPACITY);
  assert.equal(opacityAt(1, 15), SETTLED_OPACITY);
  assert.equal(opacityAt(1, 10), BASE_OPACITY);
});

test('settles on a full grid before the clear flash', () => {
  const fullFrame = FRAME_SEQUENCE.indexOf(4);
  assert.ok(fullFrame >= 0);
  for (let index = 0; index < 25; index += 1) {
    assert.equal(opacityAt(fullFrame, index), SETTLED_OPACITY);
  }
  assert.equal(opacityAt(6, 0), 0.88);
});

test('exposes a stepped interval for the whole sequence', () => {
  assert.equal(frameIntervalMs(), 1900 / FRAME_SEQUENCE.length);
});
