import { LAYERS } from './constants.js';
import { chain, clamp, multiply, move, stretch, toCss, turnX, turnY, turnZ } from './geometry.js';
import { paintBack, rasterize } from './canvasContent.js';

export function createFolderWriter({
  rootRef,
  backRef,
  frontRef,
  groundRef,
  castRef,
  shadeRef,
  glassRef,
  itemRefs,
  settingsRef,
  rendererRef,
  state,
  invalidate
}) {
  const root = rootRef.current;
  const pendingImages = new Map();
  const clearPendingImages = () => {
    pendingImages.forEach((onLoad, image) => image.removeEventListener('load', onLoad));
    pendingImages.clear();
  };

  const refreshContent = (renderer, s) => {
    if (
      state.content.key === s.content &&
      state.content.entries === s.entries &&
      state.content.renderer === renderer
    ) {
      return;
    }
    clearPendingImages();
    state.content = { key: s.content, entries: s.entries, renderer };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const keys = new Set(['back']);
    renderer.upload('back', paintBack(s.g, s.insideTop, s.insideBottom, dpr));
    itemRefs.current.slice(0, s.count).forEach((node, index) => {
      if (!node) return;
      const key = `item-${index}`;
      keys.add(key);
      let result = rasterize(node, dpr, false);
      try {
        renderer.upload(key, result.canvas);
      } catch {
        result = rasterize(node, dpr, true);
        renderer.upload(key, result.canvas);
      }
      result.pending.forEach(image => {
        const onLoad = () => {
          pendingImages.delete(image);
          invalidate();
        };
        pendingImages.set(image, onLoad);
        image.addEventListener('load', onLoad, { once: true });
      });
    });
    renderer.prune(keys);
  };

  const write = () => {
    const s = settingsRef.current;
    const { w, h, tabH, frontTop, frontH, docW, docH, scale, book: isBook } = s.g;
    const pivotX = w / 2;
    const pivotY = tabH + h / 2;
    const theta = state.front.value;
    const angle = (theta * Math.PI) / 180;
    const unfold = isBook ? clamp(-theta / 180, 0, 1) : 0;
    const shift = (w / 2) * unfold * (1 - state.anchor.value);
    const zoom = (1 + state.lift.value * 0.012) * state.squash.value * (0.94 + 0.06 * state.appear);
    root.style.opacity = state.appear < 0.999 ? state.appear.toFixed(3) : '';
    const desk = chain(
      move(pivotX, pivotY),
      turnX(state.rx.value),
      turnY(state.ry.value),
      stretch(zoom, zoom),
      move(-pivotX, -pivotY)
    );
    const folder = multiply(desk, move(shift, 0));
    const flipped = isBook && theta < -90;
    const frontZ = flipped ? '3' : '40';

    if (backRef.current) {
      backRef.current.style.transform = toCss(folder);
      backRef.current.style.setProperty('--folder-gutter', unfold.toFixed(3));
      backRef.current.style.setProperty(
        '--folder-label',
        (isBook ? 1 : 1 - clamp((-theta - 18) / 26, 0, 1)).toFixed(3)
      );
    }

    const frontMatrix = isBook
      ? chain(folder, move(0, frontTop, 2 * scale * (1 - unfold)), turnY(theta))
      : chain(folder, move(0, tabH + h, 2 * scale), turnX(theta), move(0, -frontH));
    const facing = isBook
      ? Math.sin(angle) * -0.42 + Math.cos(angle) * 0.9
      : Math.sin(angle) * 0.5 + Math.cos(angle) * 0.86;
    const light = (flipped ? -facing : facing) / (isBook ? 0.9 : 0.86);
    const glint = clamp((light - 1) * 0.9, 0, 0.18);
    const dim = clamp((1 - light) * (isBook ? 0.5 : 0.22), 0, 0.5);

    const front = frontRef.current;
    if (front) {
      front.style.transform = toCss(frontMatrix);
      front.style.zIndex = frontZ;
      front.dataset.face = flipped ? 'inner' : 'outer';
      front.style.setProperty('--folder-glint', glint.toFixed(3));
      front.style.setProperty('--folder-dim', dim.toFixed(3));
    }

    const rise = isBook ? Math.max(0, Math.sin(-angle)) : 0;
    if (groundRef.current) {
      groundRef.current.style.transform = toCss(multiply(folder, move(0, isBook ? tabH : tabH + h)));
      groundRef.current.style.opacity = (0.75 + state.lift.value * 0.25).toFixed(3);
    }
    if (castRef.current) {
      castRef.current.style.transform = toCss(
        chain(folder, move(w * rise * 0.12, frontTop + h * rise * 0.04), stretch(Math.cos(angle), 1))
      );
      castRef.current.style.opacity = (flipped ? 1 - rise * 0.7 : 0).toFixed(3);
    }
    if (shadeRef.current) {
      const edge = w * Math.cos(angle) + w * rise * 0.36;
      shadeRef.current.style.transform = toCss(
        chain(folder, move(0, frontTop + h * rise * 0.03), stretch(edge / w, 1))
      );
      shadeRef.current.style.zIndex = edge > 0 ? '39' : '2';
      shadeRef.current.style.opacity = (clamp(rise * 4, 0, 1) * (1 - rise * 0.45)).toFixed(3);
    }

    const outs = state.items
      .map((item, index) => [item, index])
      .filter(([item]) => item.layer === 'out')
      .sort((a, b) => a[0].outOrder - b[0].outOrder)
      .map(([, index]) => index);
    const matrices = [];
    state.items.forEach((item, index) => {
      const node = itemRefs.current[index];
      const z = 3 * scale + item.z.value + item.hover.value * 26 * scale;
      const matrix = chain(
        desk,
        move(item.x.value + item.mx.value, item.y.value + item.my.value, z),
        turnY(item.ry.value),
        turnZ(item.r.value),
        stretch(item.s.value, item.s.value),
        move(-docW / 2, -docH / 2)
      );
      let layer = 10 + s.count - item.rank;
      if (item.layer === 'inside' && state.phase === 'open' && state.hoveredItem === index) layer = 30;
      if (item.layer === 'out') layer = LAYERS.out + outs.indexOf(index);
      if (item.layer === 'drag') layer = LAYERS.drag;
      if (item.layer === 'focus') layer = LAYERS.focus;
      matrices.push({ index, matrix, layer, alpha: clamp(item.alpha.value, 0, 1), inside: item.layer === 'inside' });
      if (!node) return;
      node.style.transform = toCss(matrix);
      node.style.zIndex = String(layer);
      node.style.setProperty('--folder-lift', clamp(item.hover.value, 0, 2.4).toFixed(3));
      node.style.opacity = item.alpha.value < 0.995 ? Math.max(0, item.alpha.value).toFixed(3) : '';
    });

    const canvas = glassRef.current;
    const renderer = rendererRef.current;
    if (!canvas || !renderer || !s.glass) return;
    canvas.style.zIndex = frontZ;
    refreshContent(renderer, s);
    const layers = [];
    if (!flipped) {
      layers.push({ key: 'back', matrix: folder, width: w, height: tabH + h, alpha: 1 });
      matrices
        .filter(entry => entry.inside)
        .sort((a, b) => a.layer - b.layer)
        .forEach(entry =>
          layers.push({
            key: `item-${entry.index}`,
            matrix: entry.matrix,
            width: docW,
            height: docH,
            alpha: entry.alpha
          })
        );
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.render({
      dpr,
      depth: s.depth,
      origin: [pivotX, pivotY],
      view: s.view,
      layers,
      glass: {
        matrix: frontMatrix,
        width: w,
        height: frontH,
        radii: isBook ? [0, s.g.r, s.g.r, 0] : [s.g.r, s.g.r, s.g.r, s.g.r],
        spine: isBook ? w * 2 : 0,
        bleed: flipped ? 2 : 0,
        morph: isBook ? clamp((unfold - 0.55) / 0.45, 0, 1) ** 2 : 0,
        insideTop: s.insideTone[0],
        insideBottom: s.insideTone[1],
        tabRatio: tabH / (tabH + h),
        gutter: [12 * scale, isBook ? 0.12 * unfold : 0],
        bevel: 12 * scale,
        strength: 14 * scale,
        split: 0.26,
        lens: 0.02,
        frost: s.frost * 6 * scale,
        tint: [s.tint[0] / 255, s.tint[1] / 255, s.tint[2] / 255, s.light ? 0.1 : 0.14],
        haze: 0.04 + s.frost * 0.1,
        dim: dim * 0.8,
        glint,
        shine: s.light ? 0.72 : 0.85,
        light: flipped ? [0.55, -0.83] : [-0.55, -0.83]
      }
    });
  };

  write.dispose = clearPendingImages;
  return write;
}
