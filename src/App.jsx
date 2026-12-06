import { useEffect } from "react";
import ModulePage from "./pages/ModulePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import CustomCursor from "./components/CustomCursor/CustomCursor.jsx";
import { findModule } from "./data/modules.js";
import { getHashTarget, resolveRoute, useLocation } from "./router.js";

export default function App() {
  const location = useLocation();
  const route = resolveRoute(location.pathname);
  const currentModule = route.type === "module" ? findModule(route.slug) : null;
  const isHome = route.type === "home";

  useEffect(() => {
    if (location.navigationType === "load" && !location.hash) return undefined;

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
  }, [location.pathname, location.hash, location.navigationType, location.scrollY]);

  return (
    <>
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-20 focus:z-50 focus:bg-void focus:p-4 focus:text-bone">
        Aller au contenu
      </a>

      <SiteHeader internal={!isHome} />

      <main id="top" tabIndex={-1} className="relative">
        {isHome ? (
          <HomePage />
        ) : route.type === "module" ? (
          <ModulePage key={route.slug} module={currentModule} />
        ) : (
          <NotFoundPage />
        )}
      </main>

      {/* La page module tient dans une hauteur d'écran : pas de pied de page. */}
      {route.type === "module" ? null : <SiteFooter internal={!isHome} />}
      <CustomCursor />
    </>
  );
}
