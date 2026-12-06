import { useEffect, useRef } from "react";
import { Face, HALF, Strip } from "./CardFace.jsx";
import { cellCenter, computeDeckLayout } from "./layout.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);

// One card after another: each starts STEP after the last and takes FLIGHT to land. START is
// negative so the first card is already rising when the section enters (e.g. after the hero CTA).
const START = -0.05;
const flightFor = n => (n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76);

/**
 * Three cards (one column, right side) dealt in from the lower right as you
 * scroll: each rises nearly edge on, curls on its inner edge, fills with the
 * light, then flattens and drains into its cell. `children` fills the panel
 * under the cards, so the section text can sit on the left and stay pinned.
 */
export default function CardDeal({
  cards,
  tint = "var(--color-iris)",
  tintInk = "var(--color-on-primary)",
  length = 3,
  children,
  className = "",
}) {
  const section = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    const sec = section.current;
    const pane = panel.current;
    const els = [...pane.querySelectorAll("[data-card]")];
    const light = pane.querySelector("[data-light]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;
    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let deck = null;
    let grid = [];

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      if (!W || !H) return;
      deck = computeDeckLayout({ width: W, height: H, count: n });
      grid = els.map((_, i) => cellCenter(deck, i));
      els.forEach(el => {
        el.style.width = `${deck.w}px`;
        el.style.height = `${deck.h}px`;
        el.style.margin = `${-deck.h / 2}px 0 0 ${-deck.w / 2}px`;
      });
      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      // Reduced motion: no pinned scroll, the deck is simply laid out in place.
      sec.style.height = reduced
        ? "auto"
        : `calc(${length} * 100svh + ${Math.round(deck.overflow * 1.6)}px)`;
      light.style.setProperty("--gx", `calc(50% + ${deck.centerX.toFixed(1)}px)`);
      light.style.setProperty("--gy", `calc(50% + ${deck.centerY.toFixed(1)}px)`);
    };

    const frame = now => {
      if (!deck) {
        running = false;
        return;
      }
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const rect = sec.getBoundingClientRect();
      const target = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 7));
      pane.style.setProperty("--p", P.toFixed(4));

      const FLIGHT = flightFor(n);
      const STEP = FLIGHT * 0.32;
      // When the stack is taller than the free height, it pans up as the cards land.
      const pan = deck.overflow * smooth(
        clamp((P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8))),
      );
      pane.style.setProperty("--pan", pan.toFixed(1));

      let landed = 0;
      els.forEach((el, i) => {
        const gx = grid[i].x;
        const gy = grid[i].y - pan;
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);
        // Rising from below the lower right corner, almost straight up into its cell, fast then settling.
        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const fromX = gx + W * 0.2;
        const fromY = H / 2 + deck.h * 0.75 + H * 0.08;
        const viaX = gx + W * 0.03;
        const viaY = gy + H * 0.3;
        const x = u * u * fromX + 2 * u * e * viaX + e * e * gx;
        const y = u * u * fromY + 2 * u * e * viaY + e * e * gy;
        const z = Math.sin(Math.PI * t) * 140;
        // It comes in nearly edge on and steeply turned, and untwists a little more slowly than it rises,
        // so it's still turning as it lands.
        const v = (1 - t) ** 1.5;
        const rx = 28 * v;
        const ry = -62 * v ** 1.3;
        const rz = -58 * v ** 1.2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        el.style.visibility = t <= 0 ? "hidden" : "visible";

        // Curled on its inner edge (facing the left of the deck), bending away like a sheet caught by the
        // wind, and still a little curled until it's down.
        const bend = reduced ? 0 : 100 * (1 - t) ** 1.2;
        const flat = bend < 0.25;
        el.children[0].style.visibility = flat ? "hidden" : "";
        el.children[1].style.visibility = flat ? "" : "hidden";
        el.style.setProperty("--r", ((bend * 0.08) / HALF).toFixed(3));
        el.style.setProperty("--l", (bend / HALF).toFixed(3));
        const face = Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
        el.style.setProperty("--sh", (0.35 * (1 - face * face)).toFixed(3));
        el.style.setProperty("--edge-l", Math.min(0.32, bend / 320).toFixed(3));
        el.style.setProperty("--edge-r", "0");
        // Filled from the top right corner as it rises, then drained back into that corner about as the next
        // card lands.
        el.style.setProperty(
          "--fill",
          (reduced
            ? 0
            : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)))
          ).toFixed(3),
        );
        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      });
      pane.style.setProperty("--form", landed.toFixed(3));

      // Rest once the scroll has eased in, or when off screen; a scroll, a resize or entering the view wakes it.
      if (visible && Math.abs(target - P) > 1e-4) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);
    addEventListener("scroll", wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("scroll", wake);
      ro.disconnect();
    };
  }, [cards.length, length]);

  return (
    <section
      ref={section}
      className={`relative ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panel}
        className="sticky top-0 h-svh overflow-hidden"
        style={{
          "--tint": tint,
          "--tint-ink": tintInk,
          "--shade": "#000",
          "--radius": "var(--radius-card)",
          "--p": 0,
          "--form": 0,
          "--pan": 0,
        }}
      >
        {children}
        {/* The light behind the deck: grows as the cards land and shows through the gaps. */}
        <div
          data-light
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: "var(--form)",
            background:
              "radial-gradient(circle 30vmax at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--tint) 90%, white) 0%, color-mix(in srgb, var(--tint) 45%, transparent) 38%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0 [transform-style:preserve-3d]"
          aria-hidden="true"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              data-card
              className="absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]"
              style={{ visibility: "hidden" }}
            >
              {/* Bent, the card is a chain of strips; flat, it's one face, so no seam shows along its edges. */}
              <div data-strips className="absolute inset-0 [transform-style:preserve-3d]">
                <Strip card={card} side={1} k={0} />
                <Strip card={card} side={-1} k={0} />
              </div>
              <div
                data-flat
                className="absolute inset-0 overflow-hidden"
                style={{ borderRadius: "var(--radius)", visibility: "hidden" }}
              >
                <Face card={card} />
              </div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {cards.map((card, i) => (
            <li key={i}>{card.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
