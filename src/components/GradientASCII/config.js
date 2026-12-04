const MAX_COLORS = 8;
const MAX_CLICKS = 4;
const MAX_TRAIL = 24;
const CLICK_LIFE = 1.2;
const TRAIL_LIFE = 0.7;
const TRAIL_STEP = 0.015;
const INTRO_SECONDS = 2.4;
const ATLAS_CELL_W = 60;
const ATLAS_CELL_H = 100;
const ATLAS_COLUMNS = 16;
const FONT_SCALE = 0.78;
const DEFAULT_COLORS = ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8'];
const DEFAULT_CHARACTERS = ' =+xX0S8#@';
const DEFAULT_FONT = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const SHAPES = { horizon: 0, pinch: 1, rise: 2, eclipse: 3 };
const CLICK_EFFECTS = { none: 0, wave: 1, burst: 2 };

export { MAX_COLORS, MAX_CLICKS, MAX_TRAIL, CLICK_LIFE, TRAIL_LIFE, TRAIL_STEP, INTRO_SECONDS, ATLAS_CELL_W, ATLAS_CELL_H, ATLAS_COLUMNS, FONT_SCALE, DEFAULT_COLORS, DEFAULT_CHARACTERS, DEFAULT_FONT, SHAPES, CLICK_EFFECTS };
