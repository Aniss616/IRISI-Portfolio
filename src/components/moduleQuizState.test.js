import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURED_MODULES } from '../data/modules.js';
import { getModuleQuiz } from '../data/moduleQuizzes.js';
import { initialQuiz, quizTransition } from './moduleQuizState.js';

import { scoreQuiz as quizScore } from './ModuleQuiz/scoring.js';

const { questions } = getModuleQuiz(FEATURED_MODULES[0].slug);
const play = (state, ...actions) => actions.reduce(
  (current, action) => quizTransition(current, action, questions), state
);

test('every module has matching stable IDs and translated choices', () => {
  for (const module of FEATURED_MODULES) {
    const fr = getModuleQuiz(module.slug).questions;
    const en = getModuleQuiz(module.slug, 'en').questions;
    assert.equal(new Set(fr.map(q => q.id)).size, 5);
    for (const question of fr) {
      const translated = en.find(q => q.id === question.id);
      assert.equal(new Set(translated.options.map(o => o.correct)).size, 2);
      assert.notEqual(translated.q, question.q);
      const ids = question.options.map(choice => choice.id);
      assert.equal(new Set(ids).size, 4);
      assert.equal(question.options.filter(o => o.correct).length, 1);
      assert.equal(translated.options.filter(o => o.correct).length, 1);
      assert.equal(new Set(translated.options.map(choice => choice.id)).size, 4);
      assert.ok(translated.options.every(choice => choice.label));
    }
  }
});

test('previous at zero preserves selections and partial scores require submission', () => {
  const selected = play(initialQuiz, 'a');
  assert.equal(play(selected, 'previous', 'next'), selected);
  assert.equal(quizScore(questions, selected.answers), 0);
  const partial = play(selected, 'submit', 'submit', 'next', 'b', 'submit');
  assert.equal(quizScore(questions, partial.answers), 1);
});

test('editing a completed quiz invalidates feedback and preserves later answers until restart', () => {
  const done = play(initialQuiz, ...questions.flatMap(() => ['a', 'submit', 'next']));
  assert.equal(done.step, 5);
  assert.equal(quizScore(questions, done.answers), 5);
  const edited = play(done, 'previous', 'previous', 'b', 'next');
  assert.equal(edited.step, 3);
  assert.equal(edited.answers.q4.submitted, false);
  assert.equal(quizScore(questions, edited.answers), 4);
  const revised = play(edited, 'submit', 'next', 'next');
  assert.equal(revised.step, 5);
  assert.equal(quizScore(questions, revised.answers), 4);
  assert.deepEqual(play(revised, 'restart'), { step: 0, answers: {} });
});

test('identical labels remain independent for selection and scoring', () => {
  const duplicate = questions.map(q => ({ ...q, options: q.options.map(o => ({ ...o, label: 'Same' })) }));
  for (const choice of duplicate[0].options) {
    const selected = quizTransition(initialQuiz, choice.id, duplicate);
    assert.equal(selected.answers.q1.id, choice.id);
    assert.equal(quizScore(duplicate, quizTransition(selected, 'submit', duplicate).answers), choice.id === 'a' ? 1 : 0);
  }
});
