import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuizResult, isValidQuizResult, scoreAnswers } from './scoring.js';

const profiles = ['reseau', 'cloud', 'data', 'dev'];

test('scores only known answers while preserving every profile key', () => {
  assert.deepEqual(scoreAnswers(['data', 'dev', 'unknown'], profiles), {
    reseau: 0,
    cloud: 0,
    data: 1,
    dev: 1
  });
});

test('keeps the first profile in documented object order when scores tie', () => {
  assert.deepEqual(calculateQuizResult(['cloud', 'dev'], profiles), {
    scores: { reseau: 0, cloud: 1, data: 0, dev: 1 },
    key: 'cloud'
  });
});

test('rejects incomplete or malformed saved quiz data', () => {
  assert.equal(isValidQuizResult({ key: 'data', scores: { data: 2 } }, profiles), false);
  assert.equal(isValidQuizResult({ key: 'missing', scores: {} }, profiles), false);
  assert.equal(isValidQuizResult({ key: 'data', scores: { reseau: 0, cloud: 0, data: 2, dev: 0 } }, profiles), true);
});
