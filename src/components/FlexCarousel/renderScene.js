import { clamp01, easeInOut, wrap } from './math.js';

export function renderCarouselScene({
  renderer,
  gl,
  cardProgram,
  cardMesh,
  target,
  lensUniforms,
  lensMesh,
  slots,
  width,
  height,
  layout,
  position,
  reducedMotion,
  settings,
  effects,
  energy,
  focusAmount,
  focusEase,
  focusScale,
  focus,
  homeX,
  homeY,
  liquidAmount,
  deform,
  halfW,
  halfH,
  lensX,
  lens
}) {
  const instances = [];
  const m = layout;
  const cardH = m.cardH;
  const pos = position;
  const s = settings;
  const n = slots.length;
  const dpr = renderer.dpr;
  cardProgram.uniforms.uResolution.value = [width, height];
  cardProgram.uniforms.uDpr.value = dpr;
  cardProgram.uniforms.uRadius.value = s.radius;
  const shrink = 1 - clamp01(s.squeeze) * energy;
  const draws = [];
  for (let i = 0; i < n; i++) {
  const w = m.widths[i];
  const baseRel = wrap(m.centers[i] - pos, m.loop);
  for (let k = -3; k <= 3; k++) {
    const rel = baseRel + k * m.loop;
    if (Math.abs(rel) - w / 2 > width + 40) continue;
    const fx = effects.card ? effects.card(rel) : null;
    let x = homeX + rel + (fx ? fx.x : 0);
    let scale = shrink * (fx ? fx.scale : 1);
    let alpha = fx ? fx.alpha : 1;
    if (focusAmount > 0) {
      if (i === focus.index && Math.abs(rel) < w) {
        scale *= 1 + (focusScale - 1) * focusEase;
      } else {
        const order = Math.min(Math.abs(rel) / width, 1) * 0.25;
        const part = easeInOut(focusAmount * 1.25 - order);
        x += Math.sign(rel) * part * width * 0.7;
        alpha *= 1 - part;
      }
    }
    const cw = w * scale;
    if (alpha <= 0.001 || x + cw / 2 < -40 || x - cw / 2 > width + 40) continue;
    draws.push({ i, rel, x, y: homeY + (fx ? fx.y : 0), cw, ch: cardH * scale, alpha });
  }
  }
  draws.sort((a, b) => Math.abs(b.rel) - Math.abs(a.rel));
  let first = true;
  for (const draw of draws) {
  const slot = slots[draw.i];
  cardProgram.uniforms.tMap.value = slot.texture;
  cardProgram.uniforms.uRect.value = [draw.x, draw.y, draw.cw + 2, draw.ch + 2];
  cardProgram.uniforms.uSize.value = [draw.cw, draw.ch];
  cardProgram.uniforms.uImage.value = slot.image;
  cardProgram.uniforms.uAlpha.value = draw.alpha;
  cardProgram.uniforms.uReady.value = slot.ready;
  cardProgram.uniforms.uShift.value = reducedMotion ? 0 : Math.max(-1, Math.min(1, draw.rel / (width * 0.75)));
  cardProgram.uniforms.uPlaceholder.value = slot.color;
  renderer.render({ scene: cardMesh, target, clear: first });
  first = false;
  instances.push({
    index: draw.i,
    x0: draw.x - draw.cw / 2,
    x1: draw.x + draw.cw / 2,
    y0: draw.y - draw.ch / 2,
    y1: draw.y + draw.ch / 2
  });
  }
  if (first) {
  renderer.bindFramebuffer(target);
  gl.viewport(0, 0, target.width, target.height);
  gl.clear(gl.COLOR_BUFFER_BIT);
  }
  renderer.bindFramebuffer();
  target.texture.bind();
  gl.generateMipmap(gl.TEXTURE_2D);

  lensUniforms.uResolution.value = [width, height];
  lensUniforms.uDpr.value = dpr;
  lensUniforms.uCenter.value = [lensX, lens.y];
  lensUniforms.uHalf.value = [Math.max(halfW, 1), Math.max(halfH, 1)];
  lensUniforms.uAngle.value = (s.tilt * Math.PI) / 180;
  lensUniforms.uExponent.value = 2 + Math.pow(1 - clamp01(s.roundness), 1.5) * 10;
  const spanW = Math.max(halfW, 1);
  const spanH = Math.max(halfH, 1);
  const inner = Math.max(4, s.reach * (spanW + spanH) * 0.5);
  lensUniforms.uInner.value = inner;
  lensUniforms.uOuter.value = inner * 1.6;
  lensUniforms.uFlow.value = s.bend * (spanW + spanH) * 0.45;
  lensUniforms.uCurl.value = s.curl === 'rise' ? 1 : s.curl === 'fall' ? -1 : 0;
  lensUniforms.uDispersion.value = s.dispersion * 0.12 * (1 + Math.abs(deform) * liquidAmount * 1.2);
  lensUniforms.uStrength.value = effects.strength * (1 - focusEase);
  lensUniforms.uSceneAlpha.value = effects.sceneAlpha;
  renderer.render({ scene: lensMesh });
  return instances;
}
