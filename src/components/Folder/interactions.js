import { clamp } from './geometry.js';

export function attachFolderInteractions({
  root,
  state,
  settingsRef,
  setOpenRef,
  toDesk,
  startDrag,
  updateReceiving,
  wake,
  drop
}) {
  const onMove = event => {
    const drag = state.drag;
    if (drag && event.pointerId === drag.id) {
      const [x, y] = toDesk(event.clientX, event.clientY);
      state.deskX = x;
      state.deskY = y;
      const now = performance.now();
      drag.samples.push([now, x, y]);
      while (drag.samples.length > 2 && now - drag.samples[0][0] > 100) drag.samples.shift();
      if (!drag.active) {
        const threshold = event.pointerType === 'touch' ? 8 : 4;
        if (Math.hypot(event.clientX - drag.clientX, event.clientY - drag.clientY) > threshold) startDrag(drag);
      }
      if (drag.active) updateReceiving();
      wake();
    }
    if (event.pointerType === 'touch') return;
    const box = root.getBoundingClientRect();
    state.pointerX = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1.5, 1.5);
    state.pointerY = clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1.5, 1.5);
    const target = event.target.closest?.('[data-folder-item]');
    const index = target && root.contains(target) ? Number(target.getAttribute('data-folder-item')) : -1;
    state.hoveredItem = index;
    if (target && index >= 0 && !state.drag?.active) {
      const rect = target.getBoundingClientRect();
      const item = state.items[index];
      if (item) {
        item.localX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
        item.localY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      }
    }
    if (!state.hovered) {
      state.hovered = true;
      if (settingsRef.current.openOn === 'hover') setOpenRef.current(true);
    }
    wake();
  };

  const onLeave = event => {
    if (event.pointerType === 'touch' || state.drag?.active) return;
    state.hovered = false;
    state.pressed = false;
    state.hoveredItem = -1;
    if (settingsRef.current.openOn === 'hover') setOpenRef.current(false);
    wake();
  };

  const onDown = event => {
    if (event.button > 0) return;
    state.suppressClick = false;
    const target = event.target.closest?.('[data-folder-item]');
    if (target && root.contains(target) && settingsRef.current.draggable) {
      const [x, y] = toDesk(event.clientX, event.clientY);
      state.deskX = x;
      state.deskY = y;
      state.drag = {
        index: Number(target.getAttribute('data-folder-item')),
        id: event.pointerId,
        clientX: event.clientX,
        clientY: event.clientY,
        downX: x,
        downY: y,
        grabX: 0,
        grabY: 0,
        scale: 1,
        clip: null,
        active: false,
        samples: [[performance.now(), x, y]]
      };
      try {
        target.setPointerCapture(event.pointerId);
      } catch {
        state.drag.id = event.pointerId;
      }
    } else {
      state.pressed = true;
    }
    wake();
  };

  const onUp = event => {
    state.pressed = false;
    const drag = state.drag;
    if (drag && event.pointerId === drag.id) {
      state.drag = null;
      if (drag.active) drop(drag, event.type === 'pointercancel');
    }
    wake();
  };

  const onDocumentDown = event => {
    if (root.contains(event.target)) return;
    const s = settingsRef.current;
    if (state.focus >= 0) {
      state.focus = -1;
      wake();
    }
    if (s.open && s.closeOnOutsideClick) setOpenRef.current(false);
  };

  const onKey = event => {
    if (event.key !== 'Escape') return;
    if (state.focus >= 0) {
      state.focus = -1;
      wake();
      return;
    }
    const s = settingsRef.current;
    if (s.open && s.closeOnOutsideClick) setOpenRef.current(false);
  };

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  document.addEventListener('pointerdown', onDocumentDown);
  document.addEventListener('keydown', onKey);

  return () => {
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    root.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    document.removeEventListener('pointerdown', onDocumentDown);
    document.removeEventListener('keydown', onKey);
  };
}
