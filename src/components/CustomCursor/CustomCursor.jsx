import { useCustomCursor } from './useCustomCursor.js';

// The caret is a filled block; the trailing glyph names what the target under
// the pointer does. Hints are set from CSS so the engine never writes text.
export default function CustomCursor() {
  const { layerRef } = useCustomCursor();

  return (
    <div ref={layerRef} className="cursor-layer" aria-hidden="true">
      <span className="cursor-block" />
      <span className="cursor-hint" />
    </div>
  );
}
