import { useEffect, useRef } from 'react';

// Custom cursor engine.
//
// Performance contract:
//  - nothing runs unless the pointer actually moves: the animation frame is
//    scheduled by `pointermove` and cancelled as soon as it is consumed, so an
//    idle page burns zero frames;
//  - `getComputedStyle` is read on element/state changes only, never per move;
//  - the layer is written with `transform`, so no layout is triggered;
//  - the native cursor is hidden only after the custom layer has been placed,
//    so a failure before that point leaves the normal pointer intact.

// Explicit opt-in for elements that are interactive without being a link or a
// button. Not `[data-cursor]`: the root marker below uses that family of names.
// Affordance contract.
//
// The caret replaces the system pointer, so `cursor: none` is what
// `getComputedStyle` would report — the declared cursor is unreadable by design.
// The states are therefore read from the attributes the interactive components
// already publish, plus any inline `cursor` they set. Order matters: an active
// drag wins over the hover affordance on the same element.
const RULES = [
  ['[data-dragging]', 'grabbing'],
  ['[data-hover="open"]', 'zoom-in'],
  ['[data-hover="close"]', 'zoom-out'],
  ['[data-draggable], [aria-roledescription="carousel"]', 'grab'],
  ['a[href], button, summary, [role="button"], select', 'link']
];

const stateFor = element => {
  if (!element) return 'default';
  for (const [selector, state] of RULES) {
    if (element.closest(selector)) return state;
  }
  // TechText headings and folder items publish their drag affordance inline.
  for (let node = element; node; node = node.parentElement) {
    const cursor = node.style?.cursor;
    if (cursor === 'grab' || cursor === 'grabbing') return cursor;
  }
  return 'default';
};

export function useCustomCursor({ enabled = true } = {}) {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!enabled || !layer) return undefined;

    // Touch/coarse pointers keep the system cursor, and so does anyone who asks
    // for reduced motion: a replaced pointer is a decorative upgrade, not content.
    const supported = window.matchMedia?.(
      '(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)'
    );
    if (!supported?.matches) return undefined;

    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    let placed = false;
    let visible = false;
    let state = 'default';
    let target = null;
    // Set up front so the hint chip never renders without a state to show.
    layer.dataset.state = 'default';

    const paint = () => {
      frame = 0;
      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!placed) {
        placed = true;
        // Only now is it safe to hide the native pointer.
        root.dataset.customCursor = 'on';
        layer.dataset.ready = 'true';
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const setState = next => {
      if (next === state) return;
      state = next;
      layer.dataset.state = next;
    };

    const refresh = () => setState(stateFor(target));

    const show = () => {
      if (visible) return;
      visible = true;
      layer.dataset.visible = 'true';
    };

    const hide = () => {
      if (!visible) return;
      visible = false;
      layer.dataset.visible = 'false';
    };

    const onMove = event => {
      target = event.target;
      x = event.clientX;
      y = event.clientY;
      show();
      schedule();
    };

    const onOver = event => {
      target = event.target;
      refresh();
    };

    // `grab` becomes `grabbing` while the pointer is down, without a new
    // pointerover, so the press/release pair re-reads the target as well.
    const onPress = event => {
      target = event.target;
      refresh();
    };

    const onRelease = event => {
      target = event.target;
      refresh();
    };

    const onLeave = () => {
      target = null;
      hide();
      setState('default');
    };

    const onBlur = () => hide();

    const onVisibility = () => {
      if (document.hidden) hide();
    };

    // Drag and zoom states are published as attributes by the components that
    // own them. Watching just those two attributes costs nothing while idle and
    // avoids re-reading the tree on every pointer move.
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['data-dragging', 'data-hover']
    });

    root.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerover', onOver, { passive: true });
    root.addEventListener('pointerdown', onPress, { passive: true });
    root.addEventListener('pointerup', onRelease, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerdown', onPress);
      root.removeEventListener('pointerup', onRelease);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.customCursor;
      layer.removeAttribute('data-ready');
      layer.removeAttribute('data-visible');
      layer.removeAttribute('data-state');
    };
  }, [enabled]);

  return { layerRef };
}
