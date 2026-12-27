import { useEffect, useRef, useState } from 'react';
import { localizeModules } from '../../data/modules.js';
import { localizePath } from '../../lib/lang.js';
import { getCachedPoster, preparePosters } from '../../lib/poster.js';
import { resolveTheme } from '../../lib/theme.js';
import { useLang } from '../../lib/useLang.js';
import { useTheme } from '../../lib/useTheme.js';

const currentPathname = () =>
  typeof window === 'undefined' ? '/' : window.location.pathname;

const buildItems = (modules, posters, pathname) =>
  modules.map((module, index) => ({
    ...(posters ? { src: posters[index] } : {}),
    alt: module.name,
    title: module.name,
    subtitle: module.semester,
    href: localizePath(`/modules/${module.slug}`, pathname)
  }));

const readCachedItems = (modules, theme) => {
  if (typeof window === 'undefined') return null;
  const posters = modules.map((module, index) => getCachedPoster(module, index, { theme }));
  if (!modules.length || !posters.every(Boolean)) return null;
  return buildItems(modules, posters, currentPathname());
};

export function useModulePosters() {
  const { resolved } = useTheme();
  const { lang } = useLang();
  const sectionRef = useRef(null);
  const [state, setState] = useState(() => {
    const key = `${lang}:${resolved}`;
    const items = readCachedItems(localizeModules(lang), resolveTheme());
    return { key, items, posterError: false, cached: Boolean(items) };
  });

  useEffect(() => {
    const key = `${lang}:${resolved}`;
    const modules = localizeModules(lang);
    const cached = readCachedItems(modules, resolveTheme());
    if (cached) {
      setState(previous =>
        previous.key === key && previous.cached ? previous : {
          key,
          items: cached,
          posterError: false,
          cached: true
        }
      );
      return undefined;
    }

    const section = sectionRef.current;
    if (!section) return undefined;
    let alive = true;
    let idleHandle = null;
    let timeoutHandle = null;
    const controller = new AbortController();
    const pathname = currentPathname();

    const apply = (posters, failed) => {
      if (!alive) return;
      setState({
        key,
        items: buildItems(modules, failed ? null : posters, pathname),
        posterError: failed,
        cached: false
      });
    };

    const run = () => {
      idleHandle = null;
      timeoutHandle = null;
      preparePosters(modules, { signal: controller.signal })
        .then(posters => {
          apply(posters, posters.length !== modules.length || posters.some(poster => !poster));
        })
        .catch(() => apply([], true));
    };

    const build = () => {
      if (typeof requestIdleCallback === 'function') {
        idleHandle = requestIdleCallback(run, { timeout: 1200 });
      } else {
        timeoutHandle = setTimeout(run, 120);
      }
    };

    const cleanup = () => {
      alive = false;
      controller.abort();
      if (idleHandle !== null && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleHandle);
      if (timeoutHandle !== null) clearTimeout(timeoutHandle);
    };

    if (typeof IntersectionObserver === 'undefined') {
      build();
      return cleanup;
    }

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      build();
    }, { rootMargin: '800px 0px' });
    observer.observe(section);

    return () => {
      observer.disconnect();
      cleanup();
    };
  }, [resolved, lang]);

  return {
    items: state.items,
    posterError: state.posterError,
    fromCache: state.cached,
    sectionRef
  };
}
