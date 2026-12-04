import { FALLOFF_STEPS, LABEL_FONT, clamp01, noise, signed, smoothstep } from './utils.js';

export function createTechTextDrawing(state) {
  const { ctx, canvas, scratch, scratchCtx } = state;

  const falloff = (target, cx, cy, radius, strength, softness) => {
    const inner = Math.min(1, Math.max(0, 1 - softness));
    const gradient = target.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, `rgba(0, 0, 0, ${strength})`);
    if (inner > 0.995) {
      gradient.addColorStop(0.995, `rgba(0, 0, 0, ${strength})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      return gradient;
    }
    for (let i = 0; i <= FALLOFF_STEPS; i++) {
      const t = i / FALLOFF_STEPS;
      const eased = t * t * (3 - 2 * t);
      gradient.addColorStop(inner + (1 - inner) * t, `rgba(0, 0, 0, ${strength * (1 - eased)})`);
    }
    return gradient;
  };

  const blit = (target, art, dx, dy, originX, originY) => {
    target.drawImage(
      art.image,
      Math.round((art.left + dx) * state.dpr - originX),
      Math.round((art.top + dy) * state.dpr - originY)
    );
  };

  const drawReveal = settings => {
    const radius = settings.reach * state.dpr;
    const cx = state.lens.x * state.dpr;
    const cy = state.lens.y * state.dpr;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = falloff(ctx, cx, cy, radius, state.presence, settings.softness);
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    ctx.globalCompositeOperation = 'source-over';

    const x0 = Math.max(0, Math.floor(cx - radius));
    const y0 = Math.max(0, Math.floor(cy - radius));
    const x1 = Math.min(canvas.width, Math.ceil(cx + radius));
    const y1 = Math.min(canvas.height, Math.ceil(cy + radius));
    if (x1 <= x0 || y1 <= y0) return;
    const width = x1 - x0;
    const height = y1 - y0;
    if (scratch.width < width || scratch.height < height) {
      scratch.width = Math.max(scratch.width, width);
      scratch.height = Math.max(scratch.height, height);
    }
    scratchCtx.setTransform(1, 0, 0, 1, 0, 0);
    scratchCtx.globalCompositeOperation = 'source-over';
    scratchCtx.clearRect(0, 0, width, height);
    for (const glyph of state.glyphs) blit(scratchCtx, glyph.dashes, glyph.offset.x, glyph.offset.y, x0, y0);
    scratchCtx.globalCompositeOperation = 'destination-in';
    scratchCtx.fillStyle = falloff(scratchCtx, cx - x0, cy - y0, radius, 1, settings.softness);
    scratchCtx.fillRect(0, 0, width, height);
    scratchCtx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = state.presence;
    ctx.drawImage(scratch, 0, 0, width, height, x0, y0, width, height);
    ctx.globalAlpha = 1;
  };

  const crisp = value => (Math.round(value * state.dpr) + 0.5) / state.dpr;

  const perimeterPoint = (distance, width, height) => {
    let d = ((distance % (2 * (width + height))) + 2 * (width + height)) % (2 * (width + height));
    if (d < width) return [state.frame.x1 + d, state.frame.y1, 0, -1];
    d -= width;
    if (d < height) return [state.frame.x2, state.frame.y1 + d, 1, 0];
    d -= height;
    if (d < width) return [state.frame.x2 - d, state.frame.y2, 0, 1];
    d -= width;
    return [state.frame.x1, state.frame.y2 - d, -1, 0];
  };

  const drawSpecks = (settings, alpha, accent) => {
    const width = state.frame.x2 - state.frame.x1;
    const height = state.frame.y2 - state.frame.y1;
    if (width < 2 || height < 2) return;
    const perimeter = 2 * (width + height);
    const seed = state.frame.index + 1;
    const grid = 3;
    ctx.fillStyle = accent;
    ctx.strokeStyle = accent;

    for (let k = 0; k < settings.specks; k++) {
      const period = 0.5 + noise(seed, k, 11) * 1.2;
      const t = state.pulse / period + noise(seed, k, 17);
      const cycle = Math.floor(t);
      const life = t - cycle;
      if (life > 0.7) continue;
      const [px, py, nx, ny] = perimeterPoint(noise(seed, k, cycle) * perimeter, width, height);
      const pick = noise(seed, k, cycle, 2);
      const size = pick < 0.46 ? 2 : pick < 0.7 ? 3 : pick < 0.84 ? 5 : pick < 0.94 ? 8 : 11;
      const large = size >= 8;
      const out = (large ? 9 : 4) + Math.floor(noise(seed, k, cycle, 1) * 5) * grid;
      const x = state.frame.x1 + Math.round((px + nx * out - state.frame.x1) / grid) * grid;
      const y = state.frame.y1 + Math.round((py + ny * out - state.frame.y1) / grid) * grid;
      const tone = noise(seed, k, cycle, 3);
      const blink = life < 0.06 || (life > 0.32 && life < 0.36) ? 0.35 : 1;
      const opacity = alpha * (large ? 0.3 + 0.4 * tone : 0.3 + 0.6 * tone) * blink;
      const left = Math.round(x - size / 2);
      const top = Math.round(y - size / 2);
      ctx.globalAlpha = opacity;
      if (tone < 0.26 || (large && tone < 0.78)) {
        ctx.strokeRect(left + 0.5, top + 0.5, size, size);
        if (large && tone > 0.5) ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
      } else {
        ctx.fillRect(left, top, size, size);
      }
    }

    for (let j = 0; j < 2; j++) {
      const head = (state.pulse * 0.42 * settings.speed + j * 0.5) * perimeter;
      for (let i = 0; i < 4; i++) {
        const [x, y] = perimeterPoint(head - i * 6, width, height);
        const size = i === 0 ? 3 : 2;
        ctx.globalAlpha = alpha * [0.95, 0.55, 0.32, 0.16][i];
        ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
      }
    }
    ctx.globalAlpha = 1;
  };

  const drawFrame = (settings, accent) => {
    const glyph = state.glyphs[state.frame.index];
    if (!glyph || state.frame.alpha < 0.01) return;
    const alpha = state.frame.alpha;
    const x1 = crisp(state.frame.x1);
    const y1 = crisp(state.frame.y1);
    const x2 = crisp(state.frame.x2);
    const y2 = crisp(state.frame.y2);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.fillStyle = accent;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;

    const moved = Math.hypot(glyph.offset.x, glyph.offset.y);
    if (moved > 1) {
      const hx = (glyph.box.x1 + glyph.box.x2) / 2;
      const hy = (glyph.box.y1 + glyph.box.y2) / 2;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + glyph.offset.x, hy + glyph.offset.y);
      ctx.setLineDash([3, 4]);
      ctx.globalAlpha = 0.45 * alpha;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.rect(Math.round(hx) - 2, Math.round(hy) - 2, 4, 4);
      ctx.globalAlpha = 0.7 * alpha;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.rect(x1, y1, x2 - x1, y2 - y1);
    ctx.globalAlpha = 0.5 * alpha;
    ctx.stroke();
    ctx.beginPath();
    for (const [cx, cy] of [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]) {
      ctx.rect(Math.round(cx) - 2, Math.round(cy) - 2, 5, 5);
    }
    ctx.globalAlpha = 0.95 * alpha;
    ctx.fill();
    ctx.globalAlpha = 1;

    if (settings.specks > 0) drawSpecks(settings, alpha, accent);
    if (!settings.labels) return;
    ctx.font = LABEL_FONT;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.62 * alpha;
    const label = moved > 1
      ? `${signed(Math.round(glyph.offset.x))}, ${signed(Math.round(-glyph.offset.y))}`
      : `${glyph.char}  ${Math.round(glyph.box.x2 - glyph.box.x1)} × ${Math.round(glyph.box.y2 - glyph.box.y1)}`;
    ctx.fillText(label, Math.round(state.frame.x1), Math.round(state.frame.y1) - 7);
    ctx.globalAlpha = 1;
  };

  const drawLines = (settings, view, accent, alpha, growth) => {
    const pad = Math.max(12, view.size * 0.12);
    const x1 = Math.round(view.left - pad);
    const x2 = Math.round(view.right + pad);
    const room = state.width - x2 > x1;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.strokeStyle = accent;
    ctx.fillStyle = accent;
    ctx.lineWidth = 1;
    ctx.font = LABEL_FONT;
    ctx.textBaseline = 'middle';
    ctx.textAlign = room ? 'left' : 'right';
    view.lines.forEach((line, index) => {
      const grow = growth(index);
      if (grow <= 0.001) return;
      const y = crisp(line.y);
      const end = x1 + (x2 - x1) * grow;
      ctx.globalAlpha = alpha * 0.4;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(end, y);
      ctx.stroke();
      ctx.globalAlpha = alpha * 0.9;
      ctx.fillRect(x1 - 1, Math.round(line.y) - 1, 3, 3);
      ctx.fillRect(Math.round(end) - 1, Math.round(line.y) - 1, 3, 3);
      if (settings.labels) {
        ctx.globalAlpha = alpha * 0.62 * smoothstep(0.7, 1, grow);
        ctx.fillText(line.label, room ? x2 + 8 : x1 - 8, Math.round(line.y));
      }
    });
    ctx.textAlign = 'left';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
  };

  const ensureCells = (glyph, view) => {
    if (glyph.cells) return glyph.cells;
    const art = glyph.fill;
    const size = Math.max(3, Math.round(view.size / 26));
    const width = art.image.width;
    const height = art.image.height;
    const source = art.image.getContext('2d');
    const cells = [];
    glyph.cells = cells;
    glyph.assembled = 0;
    if (!source || width < 2 || height < 2) return cells;
    const data = source.getImageData(0, 0, width, height).data;
    const gx = Math.floor(art.left / size) * size;
    const gy = Math.floor(art.top / size) * size;
    const cols = Math.ceil((art.left + width / state.dpr - gx) / size) + 1;
    const rows = Math.ceil((art.top + height / state.dpr - gy) / size) + 1;
    const hit = new Uint8Array(cols * rows);
    for (let py = 0; py < height; py++) {
      for (let px = 0; px < width; px++) {
        if (data[(py * width + px) * 4 + 3] < 24) continue;
        const cx = Math.floor((art.left + px / state.dpr - gx) / size);
        const cy = Math.floor((art.top + py / state.dpr - gy) / size);
        hit[cy * cols + cx] = 1;
      }
    }
    const center = (glyph.box.x1 + glyph.box.x2) / 2;
    const along = clamp01((center - view.left) / Math.max(1, view.right - view.left));
    for (let k = 0; k < hit.length; k++) {
      if (!hit[k]) continue;
      const angle = noise(glyph.index, k, 1) * Math.PI * 2;
      const distance = view.size * (0.25 + 0.6 * noise(glyph.index, k, 2));
      const start = 0.03 + 0.36 * along + 0.12 * noise(glyph.index, k, 3);
      const land = start + 0.3 + 0.14 * noise(glyph.index, k, 4);
      cells.push({
        x: gx + (k % cols) * size,
        y: gy + Math.floor(k / cols) * size,
        size,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance * 0.7,
        start,
        land
      });
      glyph.assembled = Math.max(glyph.assembled, land);
    }
    return cells;
  };

  const cellRect = (x, y, size) => {
    const left = Math.round(x * state.dpr);
    const top = Math.round(y * state.dpr);
    return [left, top, Math.round((x + size) * state.dpr) - left, Math.round((y + size) * state.dpr) - top];
  };

  const drawAssembling = (glyph, progress, accent) => {
    const cells = glyph.cells || [];
    ctx.save();
    ctx.beginPath();
    let landed = 0;
    for (const cell of cells) {
      if (progress < cell.land) continue;
      const [x, y, width, height] = cellRect(cell.x, cell.y, cell.size);
      ctx.rect(x, y, width, height);
      landed++;
    }
    if (landed) {
      ctx.clip();
      blit(ctx, glyph.fill, 0, 0, 0, 0);
    }
    ctx.restore();
    ctx.fillStyle = accent;
    for (const cell of cells) {
      if (progress < cell.start || progress >= cell.land) continue;
      const u = (progress - cell.start) / (cell.land - cell.start);
      const eased = 1 - Math.pow(1 - u, 4);
      const size = cell.size * (0.4 + 0.6 * eased);
      const x = cell.x + (cell.size - size) / 2 + cell.dx * (1 - eased);
      const y = cell.y + (cell.size - size) / 2 + cell.dy * (1 - eased);
      const [left, top, width, height] = cellRect(x, y, size);
      ctx.globalAlpha = Math.min(1, u * 4) * (0.55 + 0.45 * eased);
      ctx.fillRect(left, top, Math.max(1, width), Math.max(1, height));
    }
    ctx.globalAlpha = 1;
  };

  const drawFilling = (glyph, lead, progress, view) => {
    const art = glyph.fill;
    const left = Math.floor(art.left * state.dpr);
    const top = Math.floor(art.top * state.dpr);
    const width = art.image.width + 2;
    const height = art.image.height + 2;
    const fill = clamp01((progress - 0.24 - 0.28 * lead) / 0.48);
    const rects = [];
    for (const band of view.bands) {
      const amount = smoothstep(0.3 * band.order, 0.3 * band.order + 0.4, fill);
      if (amount <= 0) continue;
      const span = (band.y1 - band.y0) * amount;
      const y0 = Math.round((band.up ? band.y1 - span : band.y0) * state.dpr);
      const y1 = Math.round((band.up ? band.y1 : band.y0 + span) * state.dpr);
      if (y1 > y0) rects.push([y0, y1 - y0]);
    }
    const outline = smoothstep(0.08 + 0.2 * lead, 0.22 + 0.2 * lead, progress);
    if (outline > 0.001) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(left - 2, top - 2, width + 2, height + 2);
      for (const [y, span] of rects) ctx.rect(left - 2, y, width + 2, span);
      ctx.clip('evenodd');
      ctx.globalAlpha = outline;
      blit(ctx, glyph.dashes, 0, 0, 0, 0);
      ctx.restore();
    }
    if (rects.length) {
      ctx.save();
      ctx.beginPath();
      for (const [y, span] of rects) ctx.rect(left - 2, y, width + 2, span);
      ctx.clip();
      blit(ctx, glyph.fill, 0, 0, 0, 0);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };

  return { blit, drawReveal, drawFrame, drawLines, ensureCells, drawAssembling, drawFilling };
}
