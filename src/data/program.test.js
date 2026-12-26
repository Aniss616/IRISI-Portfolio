import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ, SEMESTERS, buildParcours } from './program.js';

const parcours = buildParcours();

test('the parcours has the six semesters and the three stages', () => {
  assert.equal(parcours.length, 9);
  assert.equal(parcours.filter(item => item.tone === 'fill').length, 6);
  assert.equal(parcours.filter(item => item.tone === 'outline').length, 3);
  assert.deepEqual(
    parcours.filter(item => item.tone === 'outline').map(item => item.title),
    ['Stage initiation', 'Stage technicien', 'Projet de fin d’études'],
  );
});

test('each stage follows the semester that opens it', () => {
  assert.deepEqual(
    parcours.map(item => item.id),
    [
      'semestre-01', 'semestre-02', 'stage-02',
      'semestre-03', 'semestre-04', 'stage-04',
      'semestre-05', 'semestre-06', 'stage-06',
    ],
  );
  assert.equal(parcours[2].meta, '30 jours');
  assert.equal(parcours[5].meta, '60 jours');
});

test('semester colour tokens and modules are carried over unchanged', () => {
  for (const semester of SEMESTERS) {
    const item = parcours.find(entry => entry.id === `semestre-${semester.n}`);
    assert.equal(item.colorToken, semester.colorToken);
    assert.deepEqual(item.detail, semester.modules);
  }
});

test('closed cards use short labels', () => {
  assert.deepEqual(
    parcours.map(item => item.label),
    ['S1', 'S2', 'Init', 'S3', 'S4', 'Tech', 'S5', 'S6', 'PFE'],
  );
});

test('English parcours translates semesters, stages and module lists', () => {
  const english = buildParcours(SEMESTERS, 'en');
  assert.equal(english.length, 9);
  assert.equal(english[0].title, 'Semester 1');
  assert.ok(english[0].detail.includes('Operating Systems'));
  assert.equal(english[2].kicker, 'Internship');
  assert.equal(english[2].title, 'Initiation internship');
  assert.equal(english[2].meta, '30 days');
  assert.equal(english[5].title, 'Technician internship');
});

test('orientation choices have distinct profile keys within each question', () => {
  for (const { options } of QUIZ) {
    const keys = options.map(option => option.profile);
    assert.ok(keys.every(Boolean));
    assert.equal(new Set(keys).size, options.length);
  }
});
