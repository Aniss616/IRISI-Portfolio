import { useCallback, useEffect, useRef } from "react";

const FALLOFF_CURVES = {
  linear: p => p,
  smooth: p => p * p * (3 - 2 * p),
  sharp: p => p * p * p
};

const clamp01 = value => Math.min(1, Math.max(0, value));

const LineSidebar = ({
  items = [],
  // Token defaults keep the component on-palette in either theme.
  accentColor = "var(--color-text-primary)",
  textColor = "var(--color-text-secondary)",
  markerColor = "var(--color-marker)",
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
  itemWidth = null,
  minors = 3,
  minorInset = 4,
  fontSize = 1.1,
  smoothing = 100,
  vertical = true,
  active = null,
  progress = 0,
  hrefs = [],
  ariaLabel,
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
    if (rafRef.current != null) return;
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
      const position = vertical ? e.clientY - rect.top : e.clientX - rect.left;
      const ease = FALLOFF_CURVES[falloff] ?? FALLOFF_CURVES.linear;
      const els = itemRefs.current;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const span = vertical ? el.offsetHeight : el.offsetWidth;
        const start = vertical ? el.offsetTop : el.offsetLeft;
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
      aria-label={ariaLabel}
      className={`relative flex justify-start${showMarker && vertical ? " [padding-left:calc(var(--marker-length)+var(--marker-gap))]" : ""}${className ? ` ${className}` : ""}`}
      style={{
        "--accent-color": accentColor,
        "--text-color": textColor,
        "--marker-color": markerColor,
        "--marker-length": `${markerLength}px`,
        "--marker-gap": `${markerGap}px`,
        "--tick-scale": tickScale,
        "--tick-length": `${markerLength * tickScale}px`,
        "--tick-space": vertical ? "0px" : "2px",
        "--minor-inset": `${minorInset}px`,
        "--item-width": itemWidth ? `${itemWidth}px` : "auto",
        "--max-shift": `${maxShift}px`,
        "--item-gap": itemGap == null ? undefined : `${itemGap}px`,
        "--font-size": `${fontSize}rem`,
        "--smoothing": `${smoothing}ms`
      }}
    >
      <ul
        ref={listRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`m-0 flex list-none ${vertical ? "flex-col py-4" : "flex-row items-start"} [gap:var(--item-gap)]`}
      >
        {items.map((label, index) => {
          const isActive = active === index;

          return (
            <li
              key={`${label}-${index}`}
              data-line-item={index}
              ref={el => {
                itemRefs.current[index] = el;
              }}
              className={`relative cursor-pointer ${
                vertical
                  ? `after:absolute after:content-[''] after:-inset-x-12 after:-inset-y-[6px] ${tickClass}`
                  : "shrink-0"
              }`}
              style={vertical ? undefined : { width: "var(--item-width)" }}
            >
              <a
                href={hrefs[index]}
                aria-current={isActive ? "location" : undefined}
                onClick={event => {
                  if (
                    !onItemClick ||
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  ) {
                    return;
                  }
                  event.preventDefault();
                  onItemClick(index, label, event);
                }}
                // À l'horizontale, le lien occupe toute l'entrée : c'est lui la
                // zone de clic, et le grand trait reste centré sur le libellé.
                className={`relative ${vertical ? "block" : "flex flex-col items-center"} focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]`}
              >
                {showMarker && vertical && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(-1*var(--marker-length)-var(--marker-gap))] top-1/2 h-px origin-left [width:var(--marker-length)] [background-color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--marker-color))] [transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.5))]"
                  />
                )}

                {showMarker && !vertical && (
                  // Grand trait de l'entrée : ancrage de la section.
                  <span
                    aria-hidden="true"
                    className="block w-px [height:var(--tick-length)] [background-color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--marker-color))]"
                  />
                )}

                {showMarker && !vertical && index < items.length - 1 && (
                  // Graduations intermédiaires : la bande part du grand trait de
                  // cette entrée et va jusqu'au grand trait de la suivante, donc
                  // les traits tombent exactement à 25 %, 50 % et 75 % de l'écart.
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 h-[var(--tick-length)] [left:50%] [width:calc(100%_+_var(--item-gap))]"
                  >
                    {Array.from({ length: minors }, (_, k) => {
                      const at = (index + (k + 1) / (minors + 1)) / (items.length - 1);
                      const reach = clamp01((clamp01(progress) - at) * (items.length - 1) * 2 + 0.5);
                      return (
                        <span
                          key={`minor-${index}-${k}`}
                          className="absolute top-0 w-px -translate-x-1/2"
                          style={{
                            left: `${((k + 1) / (minors + 1)) * 100}%`,
                            height: `${((0.62 + 0.33 * reach) * 100).toFixed(1)}%`,
                            backgroundColor: `color-mix(in srgb, var(--accent-color) ${(reach * 100).toFixed(1)}%, var(--marker-color))`,
                            opacity: (0.55 + 0.4 * reach).toFixed(3)
                          }}
                        />
                      );
                    })}
                  </span>
                )}
                <span
                  className={`relative flex [color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--text-color))] [font-size:var(--font-size)] [transform:translateX(calc(var(--effect,0)*var(--max-shift)))] ${
                    vertical ? "inline-flex items-baseline leading-[1.2]" : "flex-col items-center gap-[var(--tick-space)] leading-none"
                  }`}
                >
                  {showIndex && (
                    <span
                      className={`font-mono text-[0.85em] [opacity:calc(0.55+var(--effect,0)*0.45)] ${vertical ? "mr-[0.6rem]" : ""}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  )}
                  <span className="whitespace-nowrap">{label}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default LineSidebar;
