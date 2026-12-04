export function observeFolderIntro(root, enabled, reduce, state, beginIntro) {
  if (!enabled || reduce) return () => {};
  state.intro.phase = 'wait';
  root.style.opacity = '0';
  if (typeof IntersectionObserver === 'undefined') {
    beginIntro();
    return () => {};
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    beginIntro();
  }, { threshold: 0.2 });
  observer.observe(root);
  return () => observer.disconnect();
}
