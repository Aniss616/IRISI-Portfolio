import { LINE_STEP } from './utils.js';
import { COMPONENT_DEFAULTS } from '../../data/translations.js';

const GUIDE_LABELS = COMPONENT_DEFAULTS.techText.guideLabels;

export function createTechTextLayout(state, { container, scratchCtx, refreshFonts }) {
  const family = settings => settings.fontFamily || getComputedStyle(container).fontFamily || 'sans-serif';
  const fontFor = (settings, size) => `${settings.fontWeight} ${size}px ${family(settings)}`;

  const setFont = (target, settings, size) => {
    target.font = fontFor(settings, size);
    if ('letterSpacing' in target) target.letterSpacing = `${settings.letterSpacing * size}px`;
    target.textAlign = 'left';
    target.textBaseline = 'alphabetic';
  };

  const sprite = (settings, size, glyph, stroke, ink) => {
    const pad = Math.ceil(settings.strokeWidth * 2 + 4);
    const left = glyph.box.x1 - pad;
    const top = glyph.box.y1 - pad;
    const w = glyph.box.x2 - glyph.box.x1 + pad * 2;
    const h = glyph.box.y2 - glyph.box.y1 + pad * 2;
    const image = document.createElement('canvas');
    image.width = Math.max(1, Math.ceil(w * state.dpr));
    image.height = Math.max(1, Math.ceil(h * state.dpr));
    const context = image.getContext('2d');
    if (!context) return { image, left, top };
    context.setTransform(state.dpr, 0, 0, state.dpr, -left * state.dpr, -top * state.dpr);
    setFont(context, settings, size);
    if (stroke) {
      context.lineJoin = 'round';
      context.lineWidth = settings.strokeWidth * 2;
      context.lineCap = 'butt';
      context.strokeStyle = ink;
      if (settings.lineStyle !== 'solid') {
        context.setLineDash([Math.max(1, settings.dashLength), Math.max(1, settings.dashGap)]);
      }
      context.strokeText(glyph.char, glyph.x, glyph.baseline);
      context.setLineDash([]);
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = '#000000';
      context.fillText(glyph.char, glyph.x, glyph.baseline);
      context.globalCompositeOperation = 'source-over';
    } else {
      context.fillStyle = ink;
      context.fillText(glyph.char, glyph.x, glyph.baseline);
    }
    return { image, left, top };
  };

  const ensureLayout = (settings, ink) => {
    const key = [
      settings.text,
      family(settings),
      settings.fontWeight,
      settings.fontSize,
      settings.letterSpacing,
      settings.align,
      settings.inset,
      ink,
      settings.dashLength,
      settings.dashGap,
      settings.strokeWidth,
      settings.lineStyle,
      state.width,
      state.height,
      state.dpr
    ].join('|');
    if (key === state.layoutKey && state.word) return state.word;
    state.layoutKey = key;
    const wanted = fontFor(settings, 64);
    if (document.fonts && wanted !== state.requestedFont) {
      state.requestedFont = wanted;
      document.fonts.load(wanted, settings.text).then(refreshFonts, refreshFonts);
    }

    const probe = scratchCtx;
    setFont(probe, settings, settings.fontSize);
    const lines = String(settings.text).split('\n');
    const shape = (size, line) => {
      setFont(probe, settings, size);
      const metrics = probe.measureText(line.length ? line : ' ');
      return { metrics, width: metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight };
    };
    const first = lines.map(line => shape(settings.fontSize, line));
    const wide = Math.max(...first.map(item => item.width), 1);
    const tall =
      Math.max(...first.map(item => item.metrics.actualBoundingBoxAscent), 1) +
      Math.max(...first.map(item => item.metrics.actualBoundingBoxDescent), 0) +
      (lines.length - 1) * settings.fontSize * LINE_STEP;
    const span = Math.max(0.2, 1 - 2 * settings.inset);
    const fit = Math.min(1, (state.width * span) / wide, (state.height * 0.66) / tall);
    const size = settings.fontSize * fit;
    const step = size * LINE_STEP;
    const per = lines.map(line => shape(size, line));
    const ascent = Math.max(...per.map(item => item.metrics.actualBoundingBoxAscent), 1);
    const descent = Math.max(...per.map(item => item.metrics.actualBoundingBoxDescent), 0);
    const inkWidth = Math.max(...per.map(item => item.width), 1);
    const contentHeight = ascent + descent + (lines.length - 1) * step;
    const margin = state.width * settings.inset;
    const startFor = item =>
      settings.align === 'left'
        ? margin
        : settings.align === 'right'
          ? state.width - margin - item.width
          : (state.width - item.width) / 2;
    const top = (state.height - contentHeight) / 2;
    const baselines = per.map((item, i) => top + ascent + i * step);
    const xHeight = baselines[0] - probe.measureText('x').actualBoundingBoxAscent;
    const capHeight = baselines[0] - probe.measureText('H').actualBoundingBoxAscent;
    const ascender = baselines[0] - probe.measureText('d').actualBoundingBoxAscent;
    const descender = baselines[0] + probe.measureText('p').actualBoundingBoxDescent;
    const inkTop = top - 2;
    const inkBottom = top + contentHeight + 2;
    const next = {
      size,
      top: inkTop,
      bottom: inkBottom,
      left: margin,
      right: margin + inkWidth,
      lines: [
        { y: baselines[0], label: GUIDE_LABELS.baseline },
        { y: xHeight, label: GUIDE_LABELS.xHeight },
        { y: capHeight, label: GUIDE_LABELS.capHeight },
        ...(capHeight - ascender > Math.max(11, size * 0.06) ? [{ y: ascender, label: GUIDE_LABELS.ascender }] : []),
        { y: descender, label: GUIDE_LABELS.descender }
      ],
      bands: [
        { y0: xHeight, y1: baselines[0], up: true, order: 0 },
        { y0: capHeight, y1: xHeight, up: true, order: 1 },
        { y0: inkTop, y1: capHeight, up: true, order: 2 },
        { y0: baselines[0], y1: inkBottom, up: false, order: 1 }
      ].filter(band => band.y1 - band.y0 > 0.5)
    };
    state.word = next;

    const previous = state.glyphs;
    const glyphs = [];
    let index = 0;
    lines.forEach((line, lineIndex) => {
      const item = per[lineIndex];
      const baseline = baselines[lineIndex];
      const origin = startFor(item) + item.metrics.actualBoundingBoxLeft;
      let prefix = '';
      Array.from(line).forEach(char => {
        prefix += char;
        const own = probe.measureText(char);
        const x = origin + probe.measureText(prefix).width - own.width;
        const at = index++;
        if (!char.trim()) return;
        const base = {
          char,
          line: lineIndex,
          x,
          baseline,
          box: {
            x1: x - own.actualBoundingBoxLeft,
            y1: baseline - own.actualBoundingBoxAscent,
            x2: x + own.actualBoundingBoxRight,
            y2: baseline + own.actualBoundingBoxDescent
          }
        };
        const kept = previous[glyphs.length];
        const sameGlyph = kept?.char === char && kept.index === at;
        glyphs.push({
          ...base,
          offset: sameGlyph ? kept.offset : { x: 0, y: 0 },
          velocity: sameGlyph ? kept.velocity : { x: 0, y: 0 },
          outline: sameGlyph ? kept.outline : 0,
          shown: sameGlyph ? kept.shown : 1,
          cells: null,
          assembled: 0,
          index: at,
          fill: sprite(settings, size, base, false, ink),
          dashes: sprite(settings, size, base, true, ink)
        });
      });
    });
    state.glyphs = glyphs;
    if (state.dragging >= 0 && glyphs[state.dragging]?.index !== previous[state.dragging]?.index) state.dragging = -1;
    if (state.frame.index >= 0 && glyphs[state.frame.index]?.char !== previous[state.frame.index]?.char) {
      state.frame.index = -1;
    }
    return next;
  };

  const glyphAt = (x, y) => {
    if (!state.word || y < state.word.top - 24 || y > state.word.bottom + 24) return -1;
    let bestLine = -1;
    let bestLineGap = Infinity;
    state.glyphs.forEach(glyph => {
      const gap = y < glyph.box.y1 ? glyph.box.y1 - y : y > glyph.box.y2 ? y - glyph.box.y2 : 0;
      if (gap < bestLineGap) {
        bestLineGap = gap;
        bestLine = glyph.line;
      }
    });
    if (bestLine < 0) return -1;
    let best = -1;
    let bestDistance = Infinity;
    state.glyphs.forEach((glyph, i) => {
      if (glyph.line !== bestLine) return;
      const x1 = glyph.box.x1 + glyph.offset.x;
      const x2 = glyph.box.x2 + glyph.offset.x;
      const distance = x < x1 ? x1 - x : x > x2 ? x - x2 : 0;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return bestDistance < 28 ? best : -1;
  };

  return { ensureLayout, glyphAt };
}
