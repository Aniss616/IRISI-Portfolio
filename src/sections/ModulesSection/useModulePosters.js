import { useEffect, useRef, useState } from 'react';
import { localizeModules } from '../../data/modules.js';
import { localizePath } from '../../lib/lang.js';
import { preparePosters } from '../../lib/poster.js';
import { useLang } from '../../lib/useLang.js';
import { useTheme } from '../../lib/useTheme.js';

export function useModulePosters() {
  const { resolved } = useTheme();
  const { lang } = useLang();
  const [items, setItems] = useState(null);
  const [posterError, setPosterError] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    let alive = true;
    let idleHandle = null;
    let timeoutHandle = null;
    const controller = new AbortController();

    const modules = localizeModules(lang);
    const build = () => {
      const run = () => {
        idleHandle = null;
        timeoutHandle = null;
        preparePosters(modules, { signal: controller.signal })
          .then(posters => {
            if (!alive) return;
            setPosterError(posters.length !== modules.length || posters.some(poster => !poster));
            setItems(
              modules.map((module, index) => ({
                src: posters[index],
                alt: module.name,
                title: module.name,
                subtitle: module.semester,
                href: localizePath(`/modules/${module.slug}`, window.location.pathname)
              }))
            );
          })
          .catch(() => {
            if (!alive) return;
            setPosterError(true);
            setItems(modules.map(module => ({
              title: module.name,
              subtitle: module.semester,
              href: localizePath(`/modules/${module.slug}`, window.location.pathname)
            })));
          });
      };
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

  return { items, posterError, sectionRef };
}
