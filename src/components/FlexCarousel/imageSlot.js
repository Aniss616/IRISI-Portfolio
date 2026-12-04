import { Texture } from "ogl";

export function createImageSlot(gl, item, index, anisotropy, { isAlive, isIncluded, onChange }) {
  const texture = new Texture(gl, {
    generateMipmaps: true,
    minFilter: gl.LINEAR_MIPMAP_LINEAR,
    magFilter: gl.LINEAR,
    anisotropy
  });
  const slot = {
    item,
    index,
    texture,
    aspect: 0.8,
    loaded: false,
    failed: false,
    ready: 0,
    color: [0.5, 0.5, 0.5],
    image: [1, 1],
    dispose: () => {}
  };
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.decoding = 'async';
  image.onload = () => {
    if (!isAlive() || !isIncluded(slot)) return;
    texture.image = image;
    texture.update();
    slot.image = [image.naturalWidth || 1, image.naturalHeight || 1];
    slot.aspect = slot.image[0] / slot.image[1];
    try {
      const probe = document.createElement('canvas');
      probe.width = 8;
      probe.height = 8;
      const context = probe.getContext('2d', { willReadFrequently: true });
      if (context) {
        context.drawImage(image, 0, 0, 8, 8);
        const pixels = context.getImageData(0, 0, 8, 8).data;
        const average = [0, 0, 0];
        for (let pixel = 0; pixel < pixels.length; pixel += 4) {
          average[0] += pixels[pixel];
          average[1] += pixels[pixel + 1];
          average[2] += pixels[pixel + 2];
        }
        slot.color = average.map(value => value / 64 / 255);
      }
    } catch {
      slot.color = [0.5, 0.5, 0.5];
    }
    slot.loaded = true;
    onChange();
  };
  image.onerror = () => {
    if (!isAlive()) return;
    slot.failed = true;
    onChange();
  };
  image.src = item.src;
  slot.dispose = () => {
    image.onload = null;
    image.onerror = null;
    gl.deleteTexture(texture.texture);
  };
  return slot;
}
