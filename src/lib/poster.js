import { resolveTheme } from "./theme.js";
import { TRANSLATIONS } from "../data/translations.js";

// Posters des cartes : un dégradé par module, généré en canvas (aucune image à
// téléverser, aucun réseau). Même composition pour tous, seules les teintes
// changent — la cohérence vient du gabarit, l'identité du dégradé.

const WIDTH = 720;
const HEIGHT = 960;
const cache = new Map();

let noise = null;

const noiseTile = () => {
  if (noise) return noise;
  const tile = document.createElement("canvas");
  tile.width = 160;
  tile.height = 160;
  const ctx = tile.getContext("2d");
  if (ctx) {
    const data = ctx.createImageData(tile.width, tile.height);
    for (let i = 0; i < data.data.length; i += 4) {
      const v = 120 + Math.random() * 135;
      data.data[i] = v;
      data.data[i + 1] = v;
      data.data[i + 2] = v;
      data.data[i + 3] = Math.random() * 34;
    }
    ctx.putImageData(data, 0, 0);
  }
  noise = tile;
  return tile;
};

const rgb = hex => {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map(c => c + c).join("") : value;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
};

const mix = (hex, target, amount) => {
  const [r, g, b] = rgb(hex);
  const [tr, tg, tb] = target === "black" ? [5, 5, 7] : [255, 255, 255];
  const k = Math.round(Math.min(1, Math.max(0, amount)) * 100) / 100;
  return `rgb(${Math.round(r + (tr - r) * k)}, ${Math.round(g + (tg - g) * k)}, ${Math.round(b + (tb - b) * k)})`;
};

const alpha = (hex, a) => {
  const [r, g, b] = rgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

const wrap = (ctx, text, maxWidth) => {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
};

const posterKey = (module, index, { theme = resolveTheme(), cta = true } = {}) => {
  const palette = module.colorTokens?.map(token => theme[token]) ?? module.colors;
  const [first, second] = palette || [];
  return JSON.stringify([
    module.slug,
    index,
    module.code,
    module.name,
    module.semester,
    module.description,
    first,
    second,
    WIDTH,
    HEIGHT,
    cta,
    module.lang,
  ]);
};

export function getCachedPoster(module, index = 0, options = {}) {
  return cache.get(posterKey(module, index, options));
}

export function getPoster(module, index = 0, options = {}) {
  const { theme = resolveTheme(), cta = true } = options;
  const palette = module.colorTokens?.map(token => theme[token]) ?? module.colors;
  const [first, second] = palette || [];
  const key = posterKey(module, index, { theme, cta });
  if (cache.has(key)) return cache.get(key);

  let canvas;
  let ctx;
  try {
    canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    ctx = canvas.getContext("2d");
  } catch {
    return "";
  }
  if (!ctx) return "";

  ctx.fillStyle = mix(first, "black", 0.86);
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const base = ctx.createLinearGradient(0, HEIGHT, WIDTH, 0);
  base.addColorStop(0, mix(first, "black", 0.1));
  base.addColorStop(0.5, mix(first, "black", 0.62));
  base.addColorStop(1, mix(first, "black", 0.9));
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glow = ctx.createRadialGradient(WIDTH * 0.2, HEIGHT * 0.92, 0, WIDTH * 0.2, HEIGHT * 0.92, WIDTH * 1.05);
  glow.addColorStop(0, alpha(second, 0.62));
  glow.addColorStop(1, alpha(second, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const sheen = ctx.createRadialGradient(WIDTH * 0.8, HEIGHT * 0.04, 0, WIDTH * 0.8, HEIGHT * 0.04, WIDTH * 0.95);
  sheen.addColorStop(0, "rgba(255,255,255,0.18)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let x = 60; x < WIDTH; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, HEIGHT);
    ctx.stroke();
  }
  for (let y = 60; y < HEIGHT; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(WIDTH, y + 0.5);
    ctx.stroke();
  }

  const pad = 56;
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.font = '400 250px "Geist Pixel", ui-monospace, monospace';
  ctx.fillText(String(index + 1).padStart(2, "0"), pad - 12, HEIGHT * 0.55);

  const scrim = ctx.createLinearGradient(0, HEIGHT * 0.28, 0, HEIGHT);
  scrim.addColorStop(0, "rgba(0,0,0,0)");
  scrim.addColorStop(0.45, "rgba(0,0,0,0.6)");
  scrim.addColorStop(1, "rgba(0,0,0,0.9)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const pattern = ctx.createPattern(noiseTile(), "repeat");
  if (pattern) {
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.globalAlpha = 1;
  }

  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";

  try {
    ctx.letterSpacing = "3px";
  } catch {
    /* ignore */
  }
  ctx.font = '400 22px "Geist Mono", ui-monospace, monospace';
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fillText(module.code, pad, pad + 16);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,0.46)";
  ctx.fillText(module.semester.toUpperCase(), WIDTH - pad, pad + 16);

  ctx.textAlign = "left";
  const maxWidth = WIDTH - pad * 2;

  // Bloc texte ancré en bas : nom (2 lignes max), description (3 max), et
  // l'appel à l'action seulement sur les cartes cliquables.
  let nameSize = 62;
  let nameLines = [];
  while (nameSize > 34) {
    ctx.font = `400 ${nameSize}px "Geist Serif", Georgia, serif`;
    nameLines = wrap(ctx, module.name, maxWidth);
    if (nameLines.length <= 2) break;
    nameSize -= 3;
  }
  const nameStep = nameSize * 1.12;

  ctx.font = '400 26px "Geist Serif", Georgia, serif';
  let descLines = wrap(ctx, module.description, maxWidth);
  if (descLines.length > 3) {
    descLines = descLines.slice(0, 3);
    descLines[2] = `${descLines[2].replace(/[\s,.;:]+$/, "")}…`;
  }
  const descStep = 34;

  const ctaBaseline = HEIGHT - pad;
  const descLast = HEIGHT - pad - (cta ? 54 : 18);
  const descFirst = descLast - (descLines.length - 1) * descStep;
  const nameLast = descFirst - 40;

  ctx.fillStyle = "rgba(255,255,255,0.94)";
  ctx.font = `400 ${nameSize}px "Geist Serif", Georgia, serif`;
  try {
    ctx.letterSpacing = "-2px";
  } catch {
    /* ignore */
  }
  nameLines.forEach((line, i) => {
    ctx.fillText(line, pad, nameLast - (nameLines.length - 1 - i) * nameStep);
  });

  ctx.fillStyle = "rgba(214,214,214,0.82)";
  ctx.font = '400 26px "Geist Serif", Georgia, serif';
  try {
    ctx.letterSpacing = "0px";
  } catch {
    /* ignore */
  }
  descLines.forEach((line, i) => {
    ctx.fillText(line, pad, descFirst + i * descStep);
  });

  if (cta) {
    ctx.fillStyle = "#c9b8ff";
    ctx.font = '400 19px "Geist Mono", ui-monospace, monospace';
    try {
      ctx.letterSpacing = "2px";
    } catch {
      /* ignore */
    }
    const ctaText = TRANSLATIONS[module.lang === "en" ? "en" : "fr"].poster.cta;
    ctx.fillText(ctaText, pad, ctaBaseline);
  }

  let url;
  try {
    url = canvas.toDataURL("image/jpeg", 0.9);
  } catch {
    return "";
  }
  cache.set(key, url);
  return url;
}
const nextIdle = () =>
  new Promise(resolve => {
    if (typeof requestIdleCallback === "function") requestIdleCallback(() => resolve(), { timeout: 200 });
    else setTimeout(resolve, 0);
  });

export async function preparePosters(modules, { chunked = true, signal } = {}) {
  if (signal?.aborted) return [];
  try {
    await Promise.all([
      document.fonts?.load?.('400 58px "Geist Serif"'),
      document.fonts?.load?.('400 19px "Geist Mono"'),
      document.fonts?.load?.('400 210px "Geist Pixel"'),
    ]);
  } catch {
    /* polices indisponibles : on dessine avec la pile de secours */
  }
  // Un poster coûte ~40 ms de canvas : on rend une carte par temps mort plutôt
  // que les huit d'affilée, sinon la frame du scroll avale 300 ms.
  const theme = resolveTheme();
  const posters = [];
  for (let i = 0; i < modules.length; i += 1) {
    if (chunked && i > 0) await nextIdle();
    if (signal?.aborted) break;
    posters.push(getPoster(modules[i], i, { theme }));
  }
  return posters;
}
