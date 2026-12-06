import { useEffect, useState } from "react";
import LineSidebar from "../LineSidebar.jsx";
import ThemeSelector from './ThemeSelector.jsx';
import { NAV_ITEMS } from "../../data/site.js";
import { navigate, NAVIGATE_EVENT, linkProps } from "../../router.js";

function useScrollStatus() {
  const [status, setStatus] = useState({ active: "", progress: 0 });

  useEffect(() => {
    let frame = 0;
    let routeFrame = 0;
    let nodes = [];
    let lastActive = "";
    let lastProgress = -1;

    const collect = () => {
      nodes = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    };
    const measure = () => {
      frame = 0;
      let current = "";
      const scrollY = window.scrollY;
      const atEnd = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= 160 || atEnd) current = node.id;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (current === lastActive && Math.abs(progress - lastProgress) < 0.002) return;
      lastActive = current;
      lastProgress = progress;
      setStatus({ active: current, progress });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const collectAfterRoute = () => {
      if (routeFrame) cancelAnimationFrame(routeFrame);
      routeFrame = requestAnimationFrame(() => {
        routeFrame = 0;
        collect();
        schedule();
      });
    };

    collect();
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("popstate", collectAfterRoute);
    window.addEventListener(NAVIGATE_EVENT, collectAfterRoute);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("popstate", collectAfterRoute);
      window.removeEventListener(NAVIGATE_EVENT, collectAfterRoute);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(routeFrame);
    };
  }, []);

  return status;
}

function LineNav({ internal }) {
  const labels = NAV_ITEMS.map(item => item.label);
  const hrefs = NAV_ITEMS.map(({ id }) => (internal ? `/#${id}` : `#${id}`));
  const { active, progress } = useScrollStatus();
  const index = NAV_ITEMS.findIndex(item => item.id === active);

  return (
    <LineSidebar
      items={labels}
      hrefs={hrefs}
      ariaLabel="Navigation principale"
      itemWidth={84}
      itemGap={null}
      itemPadding={8}
      accentColor="var(--color-text-primary)"
      textColor="var(--color-text-secondary)"
      markerColor="var(--color-marker)"
      showIndex
      showMarker
      proximityRadius={70}
      maxShift={0}
      falloff="smooth"
      markerLength={18}
      markerGap={8}
      tickScale={0.8}
      minors={3}
      minorInset={4}
      fontSize={0.66}
      smoothing={140}
      vertical={false}
      active={index < 0 ? null : index}
      progress={progress}
      onItemClick={internal ? index => navigate(hrefs[index]) : undefined}
      className="hidden font-mono uppercase tracking-[0.1em] md:flex [--item-gap:12px] lg:[--item-gap:34px]"
    />
  );
}

export default function SiteHeader({ internal = false }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-void from-55% to-transparent"
      />
      <div className="relative flex justify-center px-6 pb-3 pt-6">
        <LineNav internal={internal} />
        <nav aria-label="Navigation principale" className="-mx-6 overflow-x-auto px-6 md:hidden">
          <ul className="flex w-max list-none items-center gap-6 py-1">
            {NAV_ITEMS.map(({ id, label }) => {
              const href = internal ? `/#${id}` : `#${id}`;
              return (
                <li key={id}>
                  <a className="nav-link" {...(internal ? linkProps(href) : { href })}>
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <ThemeSelector />
      </div>
    </header>
  );
}
