import { lazy, Suspense, useEffect, useRef } from "react";
import GradientASCII from "./components/GradientASCII/GradientASCII.jsx";
import { DelayedDotLoader } from "./components/DotLoader/DotLoader.jsx";
import HomePage from "./pages/HomePage.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import CustomCursor from "./components/CustomCursor/CustomCursor.jsx";
import { findModule } from "./data/modules.js";
import { getHashTarget, resolveRoute, useLocation } from "./router.js";
import { useLang } from "./lib/useLang.js";
import { getTranslations } from "./lib/useTranslation.js";
import { useTheme } from "./lib/useTheme.js";

// La page d'accueil reste dans le bundle initial (elle porte les ancres) ; les
// fiches module et la 404 sont chargées à la demande.
const ModulePage = lazy(() => import("./pages/ModulePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

// Un seul canvas WebGL plein écran : on réduit la résolution sur les appareils
// tactiles (souvent à DPR 3) et on laisse l'attribut absent ailleurs.
const coarsePointer =
  typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;

export default function App() {
  const backdrop = useRef(null);
  const location = useLocation();
  const route = resolveRoute(location.pathname);
  const { colors: theme, resolved } = useTheme();
  const { lang } = useLang();
  const currentModule = route.type === "module" ? findModule(route.slug, lang) : null;
  const t = getTranslations(lang);
  const isHome = route.type === "home";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t.meta.description);
  }, [lang, t]);

  useEffect(() => {
    if (location.navigationType === "load" && !location.hash) return undefined;
    if (location.navigationType === "push" && location.preserveScroll) return undefined;

    const frame = requestAnimationFrame(() => {
      const id = getHashTarget(location.hash);
      const target = id ? document.getElementById(id) : null;
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      else if (location.navigationType === "pop") {
        window.scrollTo({ top: location.scrollY, behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.navigationType, location.preserveScroll, location.scrollY]);

  useEffect(() => {
    if (!isHome) {
      if (backdrop.current) backdrop.current.style.opacity = "0.3";
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const t = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
      if (backdrop.current) backdrop.current.style.opacity = String(1 - t * 0.68);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isHome]);

  return (
    <>
      <div
        ref={backdrop}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-void"
      >
        <GradientASCII
          colors={[theme.accentSecondary, theme.textPrimary, theme.textTertiary, theme.primary]}
          shape="horizon"
          characters=" =+xX0S8#@IRS{}_-:;,$%&/|\\^"
          cellSize={20}
          /* Les gros glyphes restent nets à 1,5×, avec moins de pixels à traiter
             qu'une résolution retina complète. */
          dpr={coarsePointer ? 1 : 1.5}
          density={0.45}
          glyphOpacity={0.5}
          glow={0.25}
          depthOfField={0}
          flicker={0.15}
          softness={0.6}
          scale={1}
          flow={0.5}
          speed={1}
          gradientOpacity={0.12}
          grain={0.08}
          variation={0}
          mouseInteraction
          scrambleRadius={0.1}
          clickEffect="wave"
          intro
          lightMode={resolved === "light"}
        />
      </div>

      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-20 focus:z-50 focus:bg-void focus:p-4 focus:text-bone">
        {t.skipLink}
      </a>

      <SiteHeader internal={!isHome} />

      <main id="top" tabIndex={-1} className="relative">
        <Suspense fallback={<DelayedDotLoader />}>
          {isHome ? (
            <HomePage />
          ) : route.type === "module" ? (
            <ModulePage key={route.slug} module={currentModule} />
          ) : (
            <NotFoundPage />
          )}
        </Suspense>
      </main>

      {/* La page module tient dans une hauteur d'écran : pas de pied de page. */}
      {route.type === "module" ? null : <SiteFooter internal={!isHome} />}
      <CustomCursor />
    </>
  );
}
