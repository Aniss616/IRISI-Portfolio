// Deck geometry. Cards are always one column deep and deal from the lower right;
// on wide panels they occupy the right column, leaving the left for the section text.
export const DECK = {
  aspect: 0.62,
  gap: 18,
  headroom: 0.16,
  footroom: 0.12,
  // Share of the panel width the deck gets: the right column, or the middle 90% on phones.
  narrow: 640,
  fieldLeft: 0.52,
  fieldWidth: 0.44,
  phoneWidth: 0.9,
};

/**
 * Sizes and places a vertical stack of cards inside a panel.
 * All returned coordinates are relative to the panel centre, in pixels.
 */
export function computeDeckLayout({
  width,
  height,
  count,
  aspect = DECK.aspect,
  gap = DECK.gap,
  headroom = DECK.headroom,
  footroom = DECK.footroom,
}) {
  const phone = width < DECK.narrow;
  const fieldW = width * (phone ? DECK.phoneWidth : DECK.fieldWidth);
  const fieldH = height * (1 - headroom - footroom);
  // The face clips its contents during the deal. Reserve enough room for the
  // heading and wrapped list; overflow is handled by the existing deck pan.
  const w = Math.min(fieldW, Math.max(220 / aspect, (fieldH - gap * (count - 1)) / count / aspect));
  const h = w * aspect;
  const totalH = count * h + gap * (count - 1);
  const top = height * headroom + Math.max(0, (fieldH - totalH) / 2);
  const centerX =
    (phone ? width / 2 : width * (DECK.fieldLeft + DECK.fieldWidth / 2)) - width / 2;
  return {
    w,
    h,
    gap,
    totalH,
    overflow: Math.max(0, totalH - fieldH),
    centerX,
    top: top - height / 2,
    centerY: top + totalH / 2 - height / 2,
  };
}

/** Centre of the i-th card in the stack, relative to the panel centre. */
export function cellCenter(layout, i) {
  return {
    x: layout.centerX,
    y: layout.top + i * (layout.h + layout.gap) + layout.h / 2,
  };
}
