import test from 'node:test';
import assert from 'node:assert/strict';
import { computeNavScrollState } from './navScroll.js';

const sections = [
  { id: 'alpha', top: 500 },
  { id: 'beta', top: 1500 },
  { id: 'gamma', top: 1800 },
  { id: 'delta', top: 4500 }
];

const stateAt = scrollY => computeNavScrollState(sections, scrollY, 1000, 5000);

test('nav progress waits for the first section and starts at zero', () => {
  assert.deepEqual(stateAt(0), { active: '', progress: 0 });
  assert.deepEqual(stateAt(339), { active: '', progress: 0 });
  assert.deepEqual(stateAt(340), { active: 'alpha', progress: 0 });
});

test('nav progress follows each section span instead of raw document length', () => {
  assert.deepEqual(stateAt(840), { active: 'alpha', progress: 0.5 / 3 });
  assert.deepEqual(stateAt(1340), { active: 'beta', progress: 1 / 3 });
  assert.deepEqual(stateAt(1490), { active: 'beta', progress: 1.5 / 3 });
  assert.deepEqual(stateAt(1640), { active: 'gamma', progress: 2 / 3 });
  assert.deepEqual(stateAt(2820), { active: 'gamma', progress: 2.5 / 3 });
});

test('nav progress reaches the last entry when the page bottoms out', () => {
  const beforeEnd = stateAt(3995);
  assert.equal(beforeEnd.active, 'gamma');
  assert.ok(beforeEnd.progress > 0.99 && beforeEnd.progress < 1);
  assert.deepEqual(stateAt(3996), { active: 'delta', progress: 1 });
  assert.deepEqual(stateAt(4000), { active: 'delta', progress: 1 });
});

test('empty and non-scrollable layouts stay harmless', () => {
  assert.deepEqual(computeNavScrollState([], 0, 900, 4000), { active: '', progress: 0 });
  assert.deepEqual(
    computeNavScrollState(sections, 0, 1000, 1000),
    { active: 'delta', progress: 0 }
  );
});
