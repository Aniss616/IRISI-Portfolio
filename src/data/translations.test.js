import test from "node:test";
import assert from "node:assert/strict";
import { TRANSLATIONS, COMPONENT_DEFAULTS } from "./translations.js";
import { FEATURED_MODULES } from "./modules.js";

const ALLOWED_TOKENS = new Set(["{label}", "{current}", "{total}", "{name}", "{index}"]);

function collectShape(value, path, result) {
  if (Array.isArray(value)) {
    result[path] = `array:${value.length}`;
    value.forEach((item, index) => collectShape(item, `${path}[${index}]`, result));
    return result;
  }
  if (value && typeof value === "object") {
    result[path] = "object";
    for (const key of Object.keys(value)) collectShape(value[key], `${path}.${key}`, result);
    return result;
  }
  result[path] = typeof value;
  return result;
}

function collectStrings(value, path, result) {
  if (typeof value === "string") {
    result.push([path, value]);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, result));
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) collectStrings(item, `${path}.${key}`, result);
  }
  return result;
}

const strings = [
  ...collectStrings(TRANSLATIONS, "TRANSLATIONS", []),
  ...collectStrings(COMPONENT_DEFAULTS, "COMPONENT_DEFAULTS", []),
];

test("French and English translations expose exactly the same structure", () => {
  assert.deepEqual(
    Object.keys(collectShape(TRANSLATIONS.en, "root", {})),
    Object.keys(collectShape(TRANSLATIONS.fr, "root", {})),
  );
  assert.deepEqual(
    collectShape(TRANSLATIONS.en, "root", {}),
    collectShape(TRANSLATIONS.fr, "root", {}),
  );
});

test("every translation leaf is a non-empty string", () => {
  for (const [path, value] of strings) {
    assert.equal(typeof value, "string", path);
    assert.ok(value.trim().length > 0, `${path} is empty`);
  }
});

test("templates only use documented placeholder tokens", () => {
  for (const [path, value] of strings) {
    for (const match of value.matchAll(/\{[^}]*\}/g)) {
      assert.ok(ALLOWED_TOKENS.has(match[0]), `${path} uses unknown token ${match[0]}`);
    }
  }
});

test("module copy is keyed by the featured module slugs", () => {
  const slugs = FEATURED_MODULES.map(module => module.slug);
  assert.deepEqual(Object.keys(TRANSLATIONS.fr.modules), slugs);
  assert.deepEqual(Object.keys(TRANSLATIONS.en.modules), slugs);
});

test("orientation quiz keeps profile keys aligned with answer profiles", () => {
  for (const lang of ["fr", "en"]) {
    const quiz = TRANSLATIONS[lang].orientationQuiz;
    assert.deepEqual(
      Object.keys(quiz.profiles),
      ["reseau", "cloud", "data", "dev"],
      `${lang} profiles`,
    );
    for (const question of quiz.quiz) {
      for (const option of question.options) {
        assert.ok(option.profile in quiz.profiles, `${lang} unknown profile ${option.profile}`);
      }
    }
  }
});
