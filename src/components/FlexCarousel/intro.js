import { clamp01, easeInOut, easeOut, easeOutQuint } from "./math.js";

export function getIntroEffects(state, width, height) {
  const progress = state.running ? state.t : state.done ? 1 : 0;
  const effects = { sceneAlpha: 1, strength: 1, card: null };
  if (!state.done && !state.running) {
    effects.sceneAlpha = 0;
    effects.strength = 0;
    return effects;
  }
  if (progress >= 1) return effects;

  if (state.kind === 'rise') {
    effects.strength = easeInOut((progress - 0.3) / 0.65);
    effects.card = relative => {
      const delay = Math.min(Math.abs(relative) / (width * 0.6), 1) * 0.34;
      const local = clamp01((progress - delay) / 0.6);
      return {
        alpha: clamp01(local * 4),
        x: 0,
        y: (1 - easeOutQuint(local)) * height * 0.62,
        scale: 0.5 + 0.5 * easeInOut((local - 0.18) / 0.82)
      };
    };
  } else if (state.kind === 'bloom') {
    effects.strength = easeInOut((progress - 0.2) / 0.8);
    effects.card = relative => {
      const delay = Math.min(Math.abs(relative) / (width * 0.6), 1) * 0.25;
      const local = easeOut((progress - delay) / 0.55);
      return { alpha: local, x: 0, y: 0, scale: 0.92 + 0.08 * local };
    };
  } else if (state.kind === 'spin') {
    effects.sceneAlpha = easeOut(progress / 0.25);
    effects.strength = easeOut((progress - 0.55) / 0.45);
  } else if (state.kind === 'deal') {
    effects.strength = easeOut((progress - 0.45) / 0.5);
    effects.card = relative => {
      const spread = Math.min(Math.abs(relative) / (width * 0.6), 1) * 0.3;
      const local = easeOut((progress - 0.12 - spread) / 0.5);
      return { alpha: easeOut((progress - spread) / 0.12), x: -relative * (1 - local), y: 0, scale: 1 };
    };
  } else {
    effects.sceneAlpha = easeOut(progress);
    effects.strength = easeOut(progress);
  }
  return effects;
}
