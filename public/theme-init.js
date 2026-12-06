// Runs synchronously before styles/React: one store for initial paint and UI.
(() => {
  if (window.irisiTheme) return;
  const key = 'irisi.theme';
  // Light-first: an absent or unreadable preference resolves to light, and
  // 'system' stays available as an explicit choice.
  const valid = value => ['light', 'dark', 'system'].includes(value) ? value : 'light';
  const media = window.matchMedia?.('(prefers-color-scheme: dark)');
  const listeners = new Set();
  const read = () => {
    try { return valid(window.localStorage.getItem(key)); }
    catch { return 'light'; }
  };
  let snapshot;
  const apply = preference => {
    const resolved = preference === 'system' ? (media?.matches ? 'dark' : 'light') : preference;
    if (snapshot?.preference === preference && snapshot.resolved === resolved) return;
    snapshot = Object.freeze({ preference, resolved });
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
    listeners.forEach(listener => listener());
  };
  apply(read());
  window.irisiTheme = Object.freeze({
    getSnapshot: () => snapshot,
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setPreference: value => {
      const preference = valid(value);
      try { window.localStorage.setItem(key, preference); }
      catch { /* Keep the selection in memory when storage is unavailable. */ }
      apply(preference);
    }
  });
  media?.addEventListener('change', () => {
    if (snapshot.preference === 'system') apply('system');
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(read());
  });
})();
