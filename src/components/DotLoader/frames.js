// 5×5 masks, row-major: "o" settled, "x" active, "c" clear flash, "." base.
// The grid fills from the bottom row up, flashes clear, blanks, then loops.
const BLANK_ROW = ".....";
const FULL_ROW = "ooooo";
const CLEAR_ROW = "ccccc";

export const FRAME_MASKS = [
  BLANK_ROW.repeat(4) + FULL_ROW,
  BLANK_ROW.repeat(3) + FULL_ROW.repeat(2),
  BLANK_ROW.repeat(2) + FULL_ROW.repeat(3),
  BLANK_ROW + FULL_ROW.repeat(4),
  FULL_ROW.repeat(5),
  CLEAR_ROW.repeat(5),
  BLANK_ROW.repeat(5),
  CLEAR_ROW.repeat(5),
  BLANK_ROW.repeat(5),
  BLANK_ROW.repeat(5)
];

export const FRAME_SEQUENCE = [0, 1, 2, 3, 4, 4, 5, 6, 7, 8, 9];

export const BASE_OPACITY = 0.08;
export const SETTLED_OPACITY = 0.42;
export const ACTIVE_OPACITY = 1;
export const CLEAR_OPACITY = 0.88;

const OPACITIES = {
  o: SETTLED_OPACITY,
  c: CLEAR_OPACITY,
  x: ACTIVE_OPACITY,
  ".": BASE_OPACITY
};

// One full cycle is 1900ms, spread over the sequence steps.
export const frameIntervalMs = (cycleMs = 1900) => cycleMs / FRAME_SEQUENCE.length;

export function opacityAt(frame, index) {
  const mask = FRAME_MASKS[FRAME_SEQUENCE[frame] ?? 0] ?? "";
  return OPACITIES[mask[index]] ?? BASE_OPACITY;
}
