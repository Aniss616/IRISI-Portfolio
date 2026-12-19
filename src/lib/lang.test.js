import test from 'node:test';
import assert from 'node:assert/strict';
import { langFromPath, localizePath, pathForLang, resolveLang, stripLangPrefix } from './lang.js';

test('reads language prefixes only on path boundaries', () => {
  assert.equal(langFromPath('/en/'), 'en');
  assert.equal(langFromPath('/fr/modules/x'), 'fr');
  assert.equal(langFromPath('/en'), 'en');
  assert.equal(langFromPath('/english'), null);
  assert.equal(langFromPath('/modules/x'), null);
});

test('strips and adds language prefixes around any route', () => {
  assert.equal(stripLangPrefix('/en/modules/sql/'), '/modules/sql/');
  assert.equal(stripLangPrefix('/fr'), '/');
  assert.equal(stripLangPrefix('/modules/sql'), '/modules/sql');
  assert.equal(pathForLang('/modules/sql', 'en'), '/en/modules/sql');
  assert.equal(pathForLang('/en/modules/sql', 'fr'), '/fr/modules/sql');
  assert.equal(pathForLang('/fr/', 'en'), '/en/');
});

test('keeps the current language prefix on internal links', () => {
  assert.equal(localizePath('/modules/sql', '/en/'), '/en/modules/sql');
  assert.equal(localizePath('/#faq', '/fr/'), '/fr/#faq');
  assert.equal(localizePath('/en/modules/sql', '/fr/'), '/en/modules/sql');
  assert.equal(localizePath('/modules/sql', '/'), '/modules/sql');
  assert.equal(localizePath('#faq', '/en/'), '#faq');
  assert.equal(localizePath('https://example.com', '/en/'), 'https://example.com');
});

test('URL language wins over saved preference; unprefixed routes use the saved value', () => {
  assert.equal(resolveLang('/en/', 'fr'), 'en');
  assert.equal(resolveLang('/fr/', 'en'), 'fr');
  assert.equal(resolveLang('/', 'en'), 'en');
  assert.equal(resolveLang('/modules/sql', 'fr'), 'fr');
});
