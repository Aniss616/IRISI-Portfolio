import { FIT_ASPECT } from "./config.js";
import { wrap } from "./math.js";

export function getCarouselMetrics(slots, width, height, settings) {
  const cardHeight = Math.max(24, settings.cardHeight * height);
  const fixedAspect = FIT_ASPECT[settings.fit];
  const widths = slots.map(slot => (fixedAspect || slot.aspect) * cardHeight);
  const centers = [];
  let cursor = 0;
  for (let index = 0; index < widths.length; index++) {
    centers.push(cursor + widths[index] / 2);
    cursor += widths[index] + settings.gap;
  }
  return { cardH: cardHeight, widths, centers, gap: settings.gap, loop: Math.max(cursor, 1) };
}

export function findNearestCenter(layout, position) {
  let nearestIndex = 0;
  let nearestDistance = Infinity;
  for (let index = 0; index < layout.centers.length; index++) {
    const distance = Math.abs(wrap(layout.centers[index] - position, layout.loop));
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestIndex = index;
    }
  }
  return nearestIndex;
}

export function getSnapPoint(layout, position) {
  const index = findNearestCenter(layout, position);
  return position + wrap(layout.centers[index] - position, layout.loop);
}

export function remapCarouselPosition(from, to, position) {
  const index = findNearestCenter(from, position);
  const offset = wrap(position - from.centers[index], from.loop);
  const cycles = Math.round((position - offset - from.centers[index]) / from.loop);
  return cycles * to.loop + to.centers[index] + offset * (to.widths[index] / from.widths[index]);
}
