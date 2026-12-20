import test from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from './template.js';

test('replaces known tokens and keeps unknown ones visible', () => {
  assert.equal(
    fillTemplate('{label}, {current} sur {total}{missing}', { label: 'Module', current: 2, total: 8 }),
    'Module, 2 sur 8{missing}',
  );
});

test('stringifies numeric values and leaves prototype keys alone', () => {
  assert.equal(fillTemplate('Image {index}', { index: 0 }), 'Image 0');
  assert.equal(fillTemplate('{toString}', {}), '{toString}');
});
