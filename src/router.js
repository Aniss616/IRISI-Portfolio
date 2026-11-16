import { useEffect, useState } from "react";

// Routeur minimal (deux routes) : pas de dépendance, historique natif.
const EVENT = "irisi:navigate";

export function usePath() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    window.addEventListener(EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(EVENT, sync);
    };
  }, []);
  return path;
}

export function navigate(to) {
  if (to === `${window.location.pathname}${window.location.search}${window.location.hash}`) return;
  window.history.pushState({}, "", to);
  window.dispatchEvent(new Event(EVENT));
  const hash = to.split("#")[1];
  requestAnimationFrame(() => {
    const target = hash ? document.getElementById(hash) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  });
}

export const linkProps = to => ({
  href: to,
  onClick: event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  },
});
