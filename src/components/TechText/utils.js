export const LABEL_FONT = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
export const FALLOFF_STEPS = 8;
export const SPRING = 320;
export const INHERIT = /^(currentcolor|inherit)$/i;
export const INTRO_DELAY = 0.15;
export const KICK_DECAY = 0.62;
export const LINE_STEP = 0.94;

export const approach = (current, target, dt, seconds) =>
  current + (target - current) * (1 - Math.exp(-dt / seconds));

export const clamp01 = value => Math.min(1, Math.max(0, Number(value) || 0));

export const smoothstep = (edge0, edge1, value) => {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export const noise = (...values) => {
  let h = 2166136261;
  for (const value of values) {
    h = Math.imul(h ^ (value | 0), 16777619);
    h ^= h >>> 13;
    h = Math.imul(h, 0x5bd1e995);
    h ^= h >>> 15;
  }
  return (h >>> 0) / 4294967296;
};

export const signed = value => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : '0');
