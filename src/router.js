import { useEffect, useState } from "react";
import { localizePath, stripLangPrefix } from "./lib/lang.js";

export const NAVIGATE_EVENT = "irisi:navigate";

const readLocation = navigationType => ({
  pathname: window.location.pathname,
  search: window.location.search,
  hash: window.location.hash,
  navigationType,
  scrollY: Number.isFinite(window.history.state?.irisiScrollY)
    ? window.history.state.irisiScrollY
    : 0,
  preserveScroll: Boolean(window.history.state?.irisiPreserveScroll),
});

export function useLocation() {
  const [location, setLocation] = useState(() =>
    typeof window === "undefined"
      ? { pathname: "/fr/", search: "", hash: "", navigationType: "load", scrollY: 0, preserveScroll: false }
      : readLocation("load")
  );

  useEffect(() => {
    const sync = event => setLocation(readLocation(event.type === "popstate" ? "pop" : "push"));
    window.addEventListener("popstate", sync);
    window.addEventListener(NAVIGATE_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(NAVIGATE_EVENT, sync);
    };
  }, []);

  return location;
}

export function navigate(to, { preserveScroll = false } = {}) {
  if (typeof window === "undefined") return;
  const target = localizePath(to, window.location.pathname);
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (target === current) return;
  const currentState = window.history.state;
  window.history.replaceState(
    {
      ...(currentState && typeof currentState === "object" ? currentState : {}),
      irisiScrollY: window.scrollY,
    },
    "",
    current
  );
  window.history.pushState(
    {
      irisiScrollY: preserveScroll ? window.scrollY : 0,
      irisiPreserveScroll: preserveScroll,
    },
    "",
    target
  );
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function resolveRoute(pathname) {
  const clean = stripLangPrefix(pathname);

  if (clean === "/" || clean === "/index.html") return { type: "home" };

  const match = clean.match(/^\/modules\/([^/]+)\/?$/);
  if (!match) return { type: "not-found" };

  let slug;
  try {
    slug = decodeURIComponent(match[1]);
  } catch {
    return { type: "not-found" };
  }

  if (!/^[a-z0-9-]+$/i.test(slug)) return { type: "not-found" };
  return { type: "module", slug };
}

export function getHashTarget(hash) {
  if (!hash) return "";
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return "";
  }
}

export const linkProps = to => {
  const href = typeof window === "undefined" ? to : localizePath(to, window.location.pathname);
  return {
    href,
    onClick: event => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.currentTarget.target === "_blank" ||
        event.currentTarget.hasAttribute("download")
      ) {
        return;
      }
      event.preventDefault();
      navigate(href);
    },
  };
};
