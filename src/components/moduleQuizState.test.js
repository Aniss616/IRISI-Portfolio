import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURED_MODULES, localizeModule } from '../data/modules.js';
import { getModuleQuestions } from '../data/moduleQuizzes.js';
import { initialQuiz, quizScore, quizTransition } from './moduleQuizState.js';

const questions = getModuleQuestions(FEATURED_MODULES[0]);
const play = (state, ...actions) => actions.reduce(
  (current, action) => quizTransition(current, action, questions), state
);

test('every module has matching stable IDs and translated choices', () => {
  for (const module of FEATURED_MODULES) {
    const fr = getModuleQuestions(module);
    const en = getModuleQuestions(localizeModule(module, 'en'), 'en');
    assert.equal(new Set(fr.map(q => q.id)).size, 3);
    for (const question of fr) {
      const translated = en.find(q => q.id === question.id);
      assert.equal(translated.answer, question.answer);
      assert.notEqual(translated.prompt, question.prompt);
      const ids = question.choices.map(choice => choice.id);
      assert.equal(new Set(ids).size, module.topics.length);
      assert.ok(ids.includes(question.answer));
      assert.deepEqual(translated.choices.map(choice => choice.id), ids);
      assert.ok(translated.choices.every(choice => choice.label));
    }
  }
});

test('previous at zero preserves selections and partial scores require submission', () => {
  const selected = play(initialQuiz, 'api');
  assert.equal(play(selected, 'previous', 'next'), selected);
  assert.equal(quizScore(questions, selected.answers), 0);
  const partial = play(selected, 'submit', 'submit', 'next', 'database', 'submit');
  assert.equal(quizScore(questions, partial.answers), 1);
});

test('editing a completed quiz invalidates feedback and preserves later answers until restart', () => {
  const done = play(initialQuiz, 'api', 'submit', 'next', 'sessions', 'submit', 'next', 'database', 'submit', 'next');
  assert.equal(done.step, 3);
  assert.equal(quizScore(questions, done.answers), 3);
  const edited = play(done, 'previous', 'previous', 'api', 'next');
  assert.equal(edited.step, 1);
  assert.equal(edited.answers.sessions.submitted, false);
  assert.equal(quizScore(questions, edited.answers), 2);
  const revised = play(edited, 'submit', 'next', 'next');
  assert.equal(revised.step, 3);
  assert.equal(quizScore(questions, revised.answers), 2);
  assert.deepEqual(play(revised, 'restart'), { step: 0, answers: {} });
});

test('identical labels remain independent for selection and scoring', () => {
  const duplicate = getModuleQuestions({ ...FEATURED_MODULES[0], topics: Array(4).fill('Same') });
  for (const choice of duplicate[0].choices) {
    const selected = quizTransition(initialQuiz, choice.id, duplicate);
    assert.equal(selected.answers.api.id, choice.id);
    assert.equal(quizScore(duplicate, quizTransition(selected, 'submit', duplicate).answers), choice.id === 'api' ? 1 : 0);
  }
});
