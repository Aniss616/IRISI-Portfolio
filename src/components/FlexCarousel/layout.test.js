import test from 'node:test';
import assert from 'node:assert/strict';
import { wrap } from './math.js';
import { findNearestCenter, getCarouselMetrics, getSnapPoint, remapCarouselPosition } from './layout.js';

test('wraps positions into the centered carousel loop', () => {
  assert.equal(wrap(85, 160), -75);
  assert.equal(wrap(-85, 160), 75);
});

test('measures card centers from aspect ratios and configured spacing', () => {
  const layout = getCarouselMetrics([{ aspect: 1 }, { aspect: 2 }], 200, 100, {
    cardHeight: 0.5,
    fit: 'natural',
    gap: 10
  });

  assert.deepEqual(layout.widths, [50, 100]);
  assert.deepEqual(layout.centers, [25, 110]);
  assert.equal(layout.loop, 170);
});

test('finds and snaps to the nearest center across loop boundaries', () => {
  const layout = getCarouselMetrics([{ aspect: 1 }, { aspect: 2 }], 200, 100, {
    cardHeight: 0.5,
    fit: 'natural',
    gap: 10
  });

  assert.equal(findNearestCenter(layout, 270), 1);
  assert.equal(getSnapPoint(layout, 0), 25);
});

test('remaps a position to the corresponding card after a resize', () => {
  const before = getCarouselMetrics([{ aspect: 1 }, { aspect: 2 }], 200, 100, {
    cardHeight: 0.5,
    fit: 'natural',
    gap: 10
  });
  const after = getCarouselMetrics([{ aspect: 1 }, { aspect: 2 }], 200, 120, {
    cardHeight: 0.5,
    fit: 'natural',
    gap: 10
  });

  assert.equal(remapCarouselPosition(before, after, 110), 130);
});
