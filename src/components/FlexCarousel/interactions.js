/** Attach the carousel's pointer, wheel, keyboard and focus interactions. */
export function attachCarouselInteractions(container, state) {
  const {
    pointer,
    getSettings,
    getWidth,
    getHeight,
    getPosition,
    setPosition,
    getVelocity,
    setVelocity,
    getGoal,
    setGoal,
    setMode,
    setWheelAt,
    setInteractedAt,
    getActiveIndex,
    getSlots,
    getInstances,
    getCallbacks,
    getItems,
    markDirty,
    setFocusPending,
    metrics,
    snapPoint,
    step,
    goTo,
    skipIntro,
    start,
    openFocus,
    closeFocus
  } = state;

  const localPoint = event => {
    const rect = container.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  };

  const onPointerDown = event => {
    if (event.button !== undefined && event.button > 0) return;
    skipIntro();
    const [x, y] = localPoint(event);
    pointer.down = true;
    pointer.id = event.pointerId;
    pointer.touch = event.pointerType === 'touch';
    pointer.startX = x;
    pointer.startY = y;
    pointer.x = x;
    pointer.y = y;
    pointer.startPos = getPosition();
    pointer.dragging = false;
    pointer.samples = [{ x, t: performance.now() }];
    setInteractedAt(performance.now());
    if (Math.abs(getVelocity()) > 40) {
      setGoal(getPosition());
      setVelocity(0);
    }
    markDirty();
    start();
  };

  const onPointerMove = event => {
    const [x, y] = localPoint(event);
    pointer.x = x;
    pointer.y = y;
    pointer.over = true;
    if (pointer.down && event.pointerId === pointer.id) {
      const dx = x - pointer.startX;
      const dy = y - pointer.startY;
      const slop = pointer.touch ? 10 : 5;
      if (!pointer.dragging) {
        if (pointer.touch && Math.abs(dy) > slop && Math.abs(dy) > Math.abs(dx)) {
          pointer.down = false;
          return;
        }
        if (Math.abs(dx) > slop) {
          pointer.dragging = true;
          pointer.startX = x;
          pointer.startPos = getPosition();
          closeFocus();
          try {
            container.setPointerCapture(event.pointerId);
          } catch {
            pointer.dragging = true;
          }
          container.setAttribute('data-dragging', '');
        }
      }
      if (pointer.dragging) {
        const position = pointer.startPos - (x - pointer.startX);
        setPosition(position);
        setGoal(position);
        setVelocity(0);
        const now = performance.now();
        pointer.samples.push({ x, t: now });
        while (pointer.samples.length > 2 && now - pointer.samples[0].t > 100) pointer.samples.shift();
      }
    }
    markDirty();
    start();
  };

  const onPointerUp = event => {
    if (!pointer.down || event.pointerId !== pointer.id) return;
    pointer.down = false;
    container.removeAttribute('data-dragging');
    const settings = getSettings();
    if (!settings) return;
    const layout = metrics(settings);
    setInteractedAt(performance.now());
    if (pointer.dragging) {
      pointer.dragging = false;
      const now = performance.now();
      const first = pointer.samples[0];
      const lastSample = pointer.samples[pointer.samples.length - 1];
      let velocity = 0;
      if (first && lastSample && lastSample.t > first.t && now - lastSample.t < 70) {
        velocity = -((lastSample.x - first.x) / (lastSample.t - first.t)) * 1000;
      }
      setVelocity(velocity);
      const position = getPosition();
      const landing = snapPoint(layout, position + velocity * 0.32);
      setGoal(landing);
      if (Math.abs(velocity) > 400 && Math.abs(landing - position) < 1) step(layout, velocity > 0 ? 1 : -1);
      setMode('spring');
      start();
      return;
    }
    if (closeFocus()) return;
    const [x, y] = localPoint(event);
    const hit = getInstances().find(
      instance => x >= instance.x0 && x <= instance.x1 && y >= instance.y0 && y <= instance.y1
    );
    if (!hit) return;
    const position = getPosition();
    const goal = getGoal();
    if (hit.index === getActiveIndex() && Math.abs(goal - position) < 2) {
      getCallbacks().onSelect?.(hit.index, getItems()[hit.index]);
      if (settings.focusOnClick) openFocus(hit.index);
    } else {
      const rel = (hit.x0 + hit.x1) / 2 - getWidth() / 2;
      setGoal(snapPoint(layout, position + rel));
      setMode('spring');
      if (settings.focusOnClick) setFocusPending(hit.index);
      start();
    }
  };

  const onPointerLeave = () => {
    pointer.over = false;
    markDirty();
    start();
  };

  const onPointerCancel = () => {
    pointer.down = false;
    pointer.dragging = false;
    container.removeAttribute('data-dragging');
    const settings = getSettings();
    if (!settings) return;
    setGoal(snapPoint(metrics(settings), getPosition()));
    setMode('spring');
    start();
  };

  const onWheel = event => {
    const settings = getSettings();
    if (!settings || event.ctrlKey) return;
    let dx = event.deltaX;
    let dy = event.deltaY;
    if (event.shiftKey && Math.abs(dx) < Math.abs(dy)) {
      dx = dy;
      dy = 0;
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? getHeight() : 1;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    if (!horizontal && !settings.captureWheel) return;
    event.preventDefault();
    skipIntro();
    setInteractedAt(performance.now());
    if (closeFocus()) return;
    const delta = Math.max(-120, Math.min(120, (horizontal ? dx : dy) * unit));
    setGoal(getGoal() + delta * 1.25);
    setMode('wheel');
    setWheelAt(performance.now());
    start();
  };

  const onKeyDown = event => {
    if (
      event.defaultPrevented ||
      event.target.closest?.('a, button, input, select, textarea, [contenteditable="true"]')
    ) return;
    const settings = getSettings();
    if (!settings) return;
    const layout = metrics(settings);
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      skipIntro();
      closeFocus();
      setInteractedAt(performance.now());
      step(layout, 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      skipIntro();
      closeFocus();
      setInteractedAt(performance.now());
      step(layout, -1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      closeFocus();
      goTo(layout, 0);
    } else if (event.key === 'End') {
      event.preventDefault();
      closeFocus();
      goTo(layout, getSlots().length - 1);
    } else if (event.key === 'Escape') {
      if (closeFocus()) event.preventDefault();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (closeFocus() || getActiveIndex() < 0) return;
      const index = getActiveIndex();
      getCallbacks().onSelect?.(index, getItems()[index]);
      if (settings.focusOnClick) openFocus(index);
    }
  };

  const onFocus = () => {
    state.setHasFocus(true);
  };
  const onBlur = () => {
    state.setHasFocus(false);
  };
  const onVisibility = () => {
    if (!document.hidden) start();
  };

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', onPointerUp);
  container.addEventListener('pointerleave', onPointerLeave);
  container.addEventListener('pointercancel', onPointerCancel);
  container.addEventListener('wheel', onWheel, { passive: false });
  container.addEventListener('keydown', onKeyDown);
  container.addEventListener('focus', onFocus);
  container.addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    container.removeEventListener('pointerdown', onPointerDown);
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerup', onPointerUp);
    container.removeEventListener('pointerleave', onPointerLeave);
    container.removeEventListener('pointercancel', onPointerCancel);
    container.removeEventListener('wheel', onWheel);
    container.removeEventListener('keydown', onKeyDown);
    container.removeEventListener('focus', onFocus);
    container.removeEventListener('blur', onBlur);
    document.removeEventListener('visibilitychange', onVisibility);
    state.setHasFocus(false);
  };
}
