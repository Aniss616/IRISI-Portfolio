import { computeDeckLayout } from './src/components/CardDeal/layout.js';

console.log('=== CARD DIMENSIONS BY VIEWPORT ===');
const viewports = [
  {w: 1920, h: 1080, label: 'Full HD'},
  {w: 1440, h: 900, label: 'MacBook 15'},
  {w: 1366, h: 768, label: 'Common laptop'},
  {w: 1280, h: 720, label: '720p laptop'},
  {w: 390, h: 844, label: 'iPhone 12/13/14'},
  {w: 375, h: 667, label: 'iPhone SE'},
];
for (const { w: width, h: height, label } of viewports) {
  if (width < 1024) {
    console.log(label, 'uses the responsive grid');
    continue;
  }
  const { w, h } = computeDeckLayout({ width: Math.min(width, 1280) - 48, height, count: 3 });
  console.log(label, Math.round(w), 'x', Math.round(h), 'px');
}
