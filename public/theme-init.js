// Runs synchronously before styles/React: one store for initial paint and UI.
(() => {
  if (window.irisiTheme) return;
  const key = 'irisi.theme';
  // Two-state preference. Anything that is not an explicit "dark" resolves to
  // light, which is the default and the light-first reading mode; a stored
  // value from the former three-way selector therefore lands on light.
  const valid = value => (value === 'dark' ? 'dark' : 'light');
  const listeners = new Set();
  const read = () => {
    try { return valid(window.localStorage.getItem(key)); }
    catch { return 'light'; }
  };
  let snapshot;
  const apply = preference => {
    const next = valid(preference);
    if (snapshot?.preference === next) return;
    snapshot = Object.freeze({ preference: next, resolved: next });
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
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
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(read());
  });
})();
