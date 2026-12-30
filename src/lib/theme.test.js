import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../../public/theme-init.js', import.meta.url), 'utf8');
function boot({ saved = null, blocked = false } = {}) {
  const events = {};
  const root = { dataset: {}, style: {} };
  const window = {
    localStorage: {
      getItem: () => { if (blocked) throw new Error('Denied'); return saved; },
      setItem: (key, value) => { if (blocked) throw new Error('Denied'); saved = value; }
    },
    addEventListener: (name, listener) => { events[name] = listener; }
  };
  const context = { window, document: { documentElement: root } };
  runInNewContext(source, context);
  return { store: window.irisiTheme, root, events, context, saved: () => saved };
}

test('initial theme honors saved choices before UI mount', () => {
  for (const saved of ['light', 'dark']) {
    const { root, store } = boot({ saved });
    assert.equal(root.dataset.theme, saved);
    assert.equal(root.style.colorScheme, saved);
    assert.equal(store.getSnapshot().preference, saved);
    assert.equal(store.getSnapshot().resolved, saved);
  }
});

test('an absent, invalid or legacy preference resolves to dark', () => {
  // 'system' is the value written by the former three-way selector.
  for (const saved of [null, 'invalid', 'DARK', '{}', 'system']) {
    const { store, root } = boot({ saved });
    assert.equal(store.getSnapshot().preference, 'dark');
    assert.equal(store.getSnapshot().resolved, 'dark');
    assert.equal(root.dataset.theme, 'dark');
  }
});

test('selection persists, survives reload and drives the document', () => {
  const fixture = boot();
  assert.equal(fixture.store.getSnapshot().preference, 'dark');
  fixture.store.setPreference('light');
  assert.equal(fixture.saved(), 'light');
  assert.equal(fixture.root.dataset.theme, 'light');
  assert.equal(fixture.root.style.colorScheme, 'light');
  assert.equal(boot({ saved: fixture.saved() }).root.dataset.theme, 'light');
  fixture.store.setPreference('dark');
  assert.equal(fixture.root.dataset.theme, 'dark');
});

test('values outside the two states collapse to dark', () => {
  const { store, root } = boot({ saved: 'light' });
  store.setPreference('system');
  assert.equal(store.getSnapshot().preference, 'dark');
  assert.equal(root.dataset.theme, 'dark');
});

test('storage denial preserves in-memory functionality', () => {
  const { store, root } = boot({ blocked: true });
  assert.equal(store.getSnapshot().preference, 'dark');
  store.setPreference('light');
  assert.equal(root.dataset.theme, 'light');
  store.setPreference('invalid');
  assert.equal(store.getSnapshot().preference, 'dark');
});

test('subscriptions clean up, initialization is idempotent and storage events synchronize', () => {
  const fixture = boot();
  let calls = 0;
  const unsubscribe = fixture.store.subscribe(() => { calls += 1; });
  fixture.store.setPreference('light');
  fixture.store.setPreference('light');
  assert.equal(calls, 1);
  unsubscribe();
  fixture.store.setPreference('dark');
  assert.equal(calls, 1);
  runInNewContext(source, fixture.context);
  assert.equal(fixture.context.window.irisiTheme, fixture.store);
  fixture.context.window.localStorage.getItem = () => 'light';
  fixture.events.storage({ key: 'irisi.theme' });
  assert.equal(fixture.root.dataset.theme, 'light');
});
