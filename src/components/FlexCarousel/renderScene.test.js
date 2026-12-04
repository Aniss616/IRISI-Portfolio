import test from 'node:test';
import assert from 'node:assert/strict';
import { renderCarouselScene } from './renderScene.js';

const uniformSet = names => Object.fromEntries(names.map(name => [name, { value: null }]));

test('renders loaded cards and returns hit regions for carousel interactions', () => {
  const cardProgram = {
    uniforms: uniformSet([
      'tMap', 'uRect', 'uResolution', 'uDpr', 'uRadius', 'uSize', 'uImage',
      'uAlpha', 'uReady', 'uShift', 'uPlaceholder'
    ])
  };
  const lensUniforms = uniformSet([
    'uResolution', 'uDpr', 'uCenter', 'uHalf', 'uAngle', 'uExponent', 'uInner',
    'uOuter', 'uFlow', 'uCurl', 'uDispersion', 'uStrength', 'uSceneAlpha'
  ]);
  const calls = [];
  const renderer = {
    dpr: 1,
    render: scene => calls.push(scene),
    bindFramebuffer: () => {}
  };
  const target = { width: 100, height: 100, texture: { bind: () => {} } };
  const gl = {
    COLOR_BUFFER_BIT: 1,
    TEXTURE_2D: 2,
    viewport: () => {},
    clear: () => {},
    generateMipmap: () => {}
  };

  const instances = renderCarouselScene({
    renderer, gl, cardProgram, cardMesh: {}, target, lensUniforms, lensMesh: {},
    slots: [{ texture: {}, image: [100, 100], ready: 1, color: [0.5, 0.5, 0.5] }],
    width: 100, height: 100,
    layout: { cardH: 80, widths: [80], centers: [40], gap: 10, loop: 90 },
    position: 40, reducedMotion: false,
    settings: { radius: 0, squeeze: 0, lensWidth: 0.5, lensHeight: 0.5, tilt: 0, roundness: 1, reach: 0.3, bend: 0, curl: 'twist', dispersion: 0 },
    effects: { card: null, strength: 1, sceneAlpha: 1 },
    energy: 0, focusAmount: 0, focusEase: 0, focusScale: 1, focus: { index: 0 },
    homeX: 50, homeY: 50, liquidAmount: 0, deform: 0, halfW: 25, halfH: 25,
    lensX: 50, lens: { x: 50, y: 50 }
  });

  assert.ok(instances.some(instance => instance.index === 0));
  assert.ok(calls.length > 0);
  assert.equal(typeof instances[0].x0, 'number');
});
