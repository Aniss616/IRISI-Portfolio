import { useCallback, useEffect, useRef, useState } from "react";

const FALLOFF_CURVES = {
  linear: p => p,
  smooth: p => p * p * (3 - 2 * p),
  sharp: p => p * p * p
};

const LineSidebar = ({
  items = [],
  accentColor = "#A855F7",
  textColor = "#c4c4c4",
  markerColor = "#6c6c6c",
  showIndex = true,
  showMarker = true,
  proximityRadius = 100,
  maxShift = 30,
  falloff = "smooth",
  markerLength = 60,
  markerGap = 0,
  tickScale = 0.5,
  scaleTick = true,
  itemGap = 20,
  fontSize = 1.1,
  smoothing = 100,
  vertical = true,
  active = null,
  progress = 0,
  onItemClick,
  className = ""
}) => {
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const targetsRef = useRef([]);
  const currentRef = useRef([]);
  const rafRef = useRef(null);
  const lastRef = useRef(0);
  const activeRef = useRef(active);
  const smoothingRef = useRef(smoothing);

  activeRef.current = active;
  smoothingRef.current = smoothing;

  // Boucle rAF unique : chaque item glisse vers sa cible avec un lissage
  // exponentiel indépendant du framerate, puis la boucle s'arrête.
  const runFrame = useCallback(now => {
    const dt = Math.min((now - lastRef.current) / 1000, 0.05);
    lastRef.current = now;
    const tau = Math.max(smoothingRef.current, 1) / 1000;
    const k = 1 - Math.exp(-dt / tau);

    let moving = false;
    const els = itemRefs.current;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (!el) continue;
      const target = Math.max(targetsRef.current[i] || 0, activeRef.current === i ? 1 : 0);
      const cur = currentRef.current[i] || 0;
      const next = cur + (target - cur) * k;
      const settled = Math.abs(target - next) < 0.0015;
      const value = settled ? target : next;
      currentRef.current[i] = value;
      el.style.setProperty("--effect", value.toFixed(4));
      if (!settled) moving = true;
    }

    rafRef.current = moving ? requestAnimationFrame(runFrame) : null;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  // La proximité se lit sur l'axe transversal : vertical quand la liste est
  // une colonne (côté), horizontale quand elle est posée en haut.
  const handlePointerMove = useCallback(
    e => {
      const list = listRef.current;
      if (!list) return;
      const rect = list.getBoundingClientRect();
      const horizontal = !vertical;
      const position = horizontal ? e.clientX - rect.left : e.clientY - rect.top;
      const ease = FALLOFF_CURVES[falloff] ?? FALLOFF_CURVES.linear;
      const els = itemRefs.current;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const span = horizontal ? el.offsetWidth : el.offsetHeight;
        const start = horizontal ? el.offsetLeft : el.offsetTop;
        const distance = Math.abs(position - (start + span / 2));
        targetsRef.current[i] = ease(Math.max(0, 1 - distance / proximityRadius));
      }
      startLoop();
    },
    [falloff, vertical, proximityRadius, startLoop]
  );

  const handlePointerLeave = useCallback(() => {
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  const handleClick = useCallback(
    (index, label) => {
      onItemClick?.(index, label);
    },
    [onItemClick]
  );

  useEffect(() => {
    startLoop();
  }, [active, startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    },
    []
  );

  const tickClass = showMarker && vertical
    ? `after:absolute after:left-[calc(-1*var(--marker-length)-var(--marker-gap))] after:top-[calc(100%+var(--item-gap)/2)] after:h-px after:opacity-50 after:content-[''] last:after:content-none after:[background-color:var(--marker-color)] after:[width:calc(var(--marker-length)*var(--tick-scale))] ${
        scaleTick
          ? "after:origin-left after:[transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.6))]"
          : "after:-translate-y-1/2"
      }`
    : "";

  return (
    <nav
      className={`relative flex justify-start${showMarker && vertical ? " [padding-left:calc(var(--marker-length)+var(--marker-gap))]" : ""}${className ? ` ${className}` : ""}`}
      style={{
        "--accent-color": accentColor,
        "--text-color": textColor,
        "--marker-color": markerColor,
        "--marker-length": `${markerLength}px`,
        "--marker-gap": `${markerGap}px`,
        "--tick-scale": tickScale,
        "--tick-length": `${markerLength * tickScale}px`,
        "--max-shift": `${maxShift}px`,
        "--item-gap": `${itemGap}px`,
        "--font-size": `${fontSize}rem`,
        "--smoothing": `${smoothing}ms`
      }}
    >
      {showMarker && !vertical && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/12">
          <span
            className="block h-px origin-left bg-white/70"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
          />
        </span>
      )}
      <ul
        ref={listRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`m-0 flex list-none ${vertical ? "flex-col py-4" : "flex-row items-center"} [gap:var(--item-gap)]`}
      >
        {items.map((label, index) => (
          <li
            key={`${label}-${index}`}
            data-line-item={index}
            ref={el => {
              itemRefs.current[index] = el;
            }}
            aria-current={active === index ? "true" : undefined}
            onClick={() => handleClick(index, label)}
            className={`relative cursor-pointer after:absolute after:content-[''] ${vertical ? "after:-inset-x-12 after:-inset-y-[6px]" : "after:-inset-x-2 after:-inset-y-3"} ${tickClass}`}
          >
            {showMarker &&
              !vertical && (
                <span
                  aria-hidden="true"
                  className="absolute -top-[calc(var(--item-gap)/2)] left-0 w-px origin-top [height:var(--tick-length)] [background-color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--marker-color))] [transform:translateX(-50%)_scaleY(calc(0.8+var(--effect,0)*0.6))]"
                />
              )}
            {showMarker &&
              vertical && (
                <span
                  aria-hidden="true"
                  className="absolute left-[calc(-1*var(--marker-length)-var(--marker-gap))] top-1/2 h-px origin-left [width:var(--marker-length)] [background-color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--marker-color))] [transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.5))]"
                />
              )}
            <span
              className={`relative flex [color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--text-color))] [font-size:var(--font-size)] [transform:translateX(calc(var(--effect,0)*var(--max-shift)))] ${
                vertical ? "inline-flex items-baseline leading-[1.2]" : "flex-col items-center gap-1.5 leading-none"
              }`}
            >
              {showIndex && (
                <span
                  className={`font-mono text-[0.85em] [opacity:calc(0.55+var(--effect,0)*0.45)] ${vertical ? "mr-[0.6rem]" : ""}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span className={vertical ? "" : "whitespace-nowrap"}>{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default LineSidebar;
