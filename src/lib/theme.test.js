import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../../public/theme-init.js', import.meta.url), 'utf8');
function boot({ saved = null, dark = false, blocked = false } = {}) {
  const events = {};
  const media = { matches: dark, addEventListener: (name, listener) => { events[name] = listener; } };
  const root = { dataset: {}, style: {} };
  const window = {
    matchMedia: () => media,
    localStorage: {
      getItem: () => { if (blocked) throw new Error('Denied'); return saved; },
      setItem: (key, value) => { if (blocked) throw new Error('Denied'); saved = value; }
    },
    addEventListener: (name, listener) => { events[name] = listener; }
  };
  const context = { window, document: { documentElement: root } };
  runInNewContext(source, context);
  return { store: window.irisiTheme, root, events, media, context, saved: () => saved };
}

test('initial theme honors light/dark saved choices before UI mount', () => {
  for (const saved of ['light', 'dark']) {
    const { root, store } = boot({ saved, dark: saved === 'light' });
    assert.equal(root.dataset.theme, saved);
    assert.equal(root.style.colorScheme, saved);
    assert.equal(store.getSnapshot().preference, saved);
  }
});

test('missing and invalid preferences default to light, ignoring the system', () => {
  for (const saved of [null, 'invalid', 'LIGHT', '{}']) {
    for (const dark of [true, false]) {
      const { store, root } = boot({ saved, dark });
      assert.equal(store.getSnapshot().preference, 'light');
      assert.equal(store.getSnapshot().resolved, 'light');
      assert.equal(root.dataset.theme, 'light');
    }
  }
});

test('system remains an explicit choice and then follows its changes', () => {
  const { store, media, events } = boot({ saved: 'system', dark: true });
  assert.equal(store.getSnapshot().resolved, 'dark');
  media.matches = false;
  events.change();
  assert.equal(store.getSnapshot().resolved, 'light');
});

test('explicit selection persists, survives reload and ignores system changes', () => {
  const fixture = boot();
  fixture.store.setPreference('dark');
  assert.equal(fixture.saved(), 'dark');
  fixture.events.change();
  assert.equal(fixture.store.getSnapshot().resolved, 'dark');
  assert.equal(boot({ saved: fixture.saved() }).root.dataset.theme, 'dark');
  fixture.store.setPreference('system');
  assert.equal(fixture.root.dataset.theme, 'light');
});

test('storage denial preserves in-memory functionality', () => {
  const { store, root } = boot({ blocked: true });
  assert.equal(store.getSnapshot().preference, 'light');
  store.setPreference('dark');
  assert.equal(root.dataset.theme, 'dark');
  store.setPreference('invalid');
  assert.equal(store.getSnapshot().preference, 'light');
});

test('subscriptions clean up, initialization is idempotent and storage events synchronize', () => {
  const fixture = boot();
  let calls = 0;
  const unsubscribe = fixture.store.subscribe(() => { calls += 1; });
  fixture.store.setPreference('dark');
  fixture.store.setPreference('dark');
  assert.equal(calls, 1);
  unsubscribe();
  fixture.store.setPreference('light');
  assert.equal(calls, 1);
  runInNewContext(source, fixture.context);
  assert.equal(fixture.context.window.irisiTheme, fixture.store);
  fixture.context.window.localStorage.getItem = () => 'dark';
  fixture.events.storage({ key: 'irisi.theme' });
  assert.equal(fixture.root.dataset.theme, 'dark');
});
