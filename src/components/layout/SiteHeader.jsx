import { useEffect, useRef, useState } from "react";
import LineSidebar from "../LineSidebar.jsx";
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';
import { NAV_ITEMS } from "../../data/site.js";
import { NAVIGATE_EVENT } from "../../router.js";
import { useTranslation } from "../../lib/useTranslation.js";
import { computeNavScrollState } from "./navScroll.js";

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
      const scrollY = window.scrollY;
      const sections = nodes.map(node => ({
        id: node.id,
        top: node.getBoundingClientRect().top + scrollY
      }));
      const { active, progress } = computeNavScrollState(
        sections,
        scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      if (active === lastActive && Math.abs(progress - lastProgress) < 0.002) return;
      lastActive = active;
      lastProgress = progress;
      setStatus({ active, progress });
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

function LineNav() {
  const t = useTranslation();
  const labels = t.nav.map(item => item.label);
  const hrefs = NAV_ITEMS.map(({ id }) => `#${id}`);
  const { active, progress } = useScrollStatus();
  const index = NAV_ITEMS.findIndex(item => item.id === active);
  const scrollerRef = useRef(null);

  // Quand la règle dépasse l'écran, elle défile seule pour garder la section
  // en cours au centre. On écrit scrollLeft sur ce seul conteneur : un
  // scrollIntoView interromprait le défilement doux de la page.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const item = scroller?.querySelector(`[data-line-item="${index}"]`);
    if (!item) return;
    const box = scroller.getBoundingClientRect();
    const target = item.getBoundingClientRect();
    scroller.scrollTo({
      left: scroller.scrollLeft + target.left + target.width / 2 - box.left - box.width / 2,
    });
  }, [index]);

  return (
    // Le padding laisse la place à l'anneau de focus, que overflow rognerait.
    <div
      ref={scrollerRef}
      className="-m-2 min-w-0 overflow-x-auto scroll-smooth p-2 [scrollbar-width:none] motion-reduce:scroll-auto"
    >
      <LineSidebar
        items={labels}
        hrefs={hrefs}
        ariaLabel={t.navLabel}
        itemWidth={84}
        itemGap={null}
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
        keepPassedActive
        progress={progress}
        className="w-max font-mono uppercase tracking-[0.1em] [--item-gap:12px] lg:[--item-gap:34px]"
      />
    </div>
  );
}

export default function SiteHeader({ internal = false }) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 overflow-visible"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-void from-55% to-transparent"
      />
      {/* Sous xl, la marge droite réserve la place des boutons de thème et de langue. */}
      <div className="relative flex justify-center pb-3 pl-6 pr-[124px] pt-6 overflow-visible xl:pr-6">
        {/* Les sections numérotées de l'accueil n'ont pas de sens sur les
            pages internes (module, 404) : seul le thème y reste. */}
        {!internal && <LineNav />}
        <LangToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
