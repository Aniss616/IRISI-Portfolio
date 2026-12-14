import { useEffect, useState } from "react";
import { FRAME_SEQUENCE, frameIntervalMs, opacityAt } from "./frames.js";
import { useTranslation } from "../../lib/useTranslation.js";

const DOTS = Array.from({ length: 25 }, (_, index) => index);
const REDUCED_FRAME = 4; // fully settled grid, no stepping

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

export default function DotLoader() {
  const t = useTranslation();
  const [reduced] = useState(prefersReducedMotion);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(
      () => setFrame(current => (current + 1) % FRAME_SEQUENCE.length),
      frameIntervalMs()
    );
    return () => clearInterval(id);
  }, [reduced]);

  const shownFrame = reduced ? REDUCED_FRAME : frame;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 grid place-items-center bg-void/85 backdrop-blur-sm"
    >
      <div aria-hidden="true" className="grid grid-cols-5 gap-2">
        {DOTS.map(index => (
          <span
            key={index}
            className="h-2.5 w-2.5 rounded-[1px] bg-bone transition-opacity duration-150 ease-linear"
            style={{ opacity: opacityAt(shownFrame, index) }}
          />
        ))}
      </div>
      <span className="sr-only">{t.loading}</span>
    </div>
  );
}

// Page chunks are cached after the first visit, so most route changes resolve
// instantly. Only surface the loader when the wait is long enough to notice.
export function DelayedDotLoader({ delay = 200 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(id);
  }, [delay]);

  return visible ? <DotLoader /> : null;
}
