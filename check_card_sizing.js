const DECK = { aspect: 0.62, gap: 18, headroom: 0.16, footroom: 0.12, narrow: 640, fieldLeft: 0.52, fieldWidth: 0.44, phoneWidth: 0.9 };

function computeDeckLayout(width, height, count) {
  count = count || 3;
  const phone = width < DECK.narrow;
  const fieldW = width * (phone ? DECK.phoneWidth : DECK.fieldWidth);
  const fieldH = height * (1 - DECK.headroom - DECK.footroom);
  const w = Math.min(fieldW, (fieldH - DECK.gap * (count - 1)) / count / DECK.aspect);
  const h = w * DECK.aspect;
  return { w: Math.round(w), h: Math.round(h), fieldH: Math.round(fieldH), contentH: Math.round(h - 40) };
}

console.log('=== CARD DIMENSIONS BY VIEWPORT ===');
const viewports = [
  {w: 1920, h: 1080, label: 'Full HD'},
  {w: 1440, h: 900, label: 'MacBook 15'},
  {w: 1366, h: 768, label: 'Common laptop'},
  {w: 1280, h: 720, label: '720p laptop'},
  {w: 390, h: 844, label: 'iPhone 12/13/14'},
  {w: 375, h: 667, label: 'iPhone SE'},
];
viewports.forEach(vp => {
  const layout = computeDeckLayout(vp.w, vp.h);
  console.log(vp.label + ' (' + vp.w + 'x' + vp.h + '): card=' + layout.w + 'x' + layout.h + 'px, content area=' + layout.contentH + 'px (fieldH=' + layout.fieldH + 'px)');
});

console.log('');
console.log('=== CONTENT NEEDS ESTIMATION ===');
console.log('PillarContent: h3 (~24px) + 4 li @ 14px * 1.375 leading + 6px gap');
const contentNeeded = 24 + 4 * (14 * 1.375 + 6);
console.log('Estimated content height needed: ~' + Math.round(contentNeeded) + 'px');
console.log('Padding p-5 = 40px vertical');