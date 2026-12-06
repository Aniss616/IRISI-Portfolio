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

test('an absent, invalid or legacy preference resolves to light', () => {
  // 'system' is the value written by the former three-way selector.
  for (const saved of [null, 'invalid', 'LIGHT', '{}', 'system']) {
    const { store, root } = boot({ saved });
    assert.equal(store.getSnapshot().preference, 'light');
    assert.equal(store.getSnapshot().resolved, 'light');
    assert.equal(root.dataset.theme, 'light');
  }
});

test('selection persists, survives reload and drives the document', () => {
  const fixture = boot();
  assert.equal(fixture.store.getSnapshot().preference, 'light');
  fixture.store.setPreference('dark');
  assert.equal(fixture.saved(), 'dark');
  assert.equal(fixture.root.dataset.theme, 'dark');
  assert.equal(fixture.root.style.colorScheme, 'dark');
  assert.equal(boot({ saved: fixture.saved() }).root.dataset.theme, 'dark');
  fixture.store.setPreference('light');
  assert.equal(fixture.root.dataset.theme, 'light');
});

test('values outside the two states collapse to light', () => {
  const { store, root } = boot({ saved: 'dark' });
  store.setPreference('system');
  assert.equal(store.getSnapshot().preference, 'light');
  assert.equal(root.dataset.theme, 'light');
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
