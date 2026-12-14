import { useEffect, useState } from 'react';

const STORAGE_KEY = 'irisi-lang';

export function useLang() {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'fr';
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
    const path = window.location.pathname;
    if (path.startsWith('/en')) return 'en';
    if (path.startsWith('/fr')) return 'fr';
    return 'fr';
  });

  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') {
        setLang(saved);
      }
    };
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/en')) setLang('en');
      else if (path.startsWith('/fr')) setLang('fr');
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('irisi:navigate', handlePopState);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('irisi:navigate', handlePopState);
    };
  }, []);

  const toggleLang = () => {
    const next = lang === 'fr' ? 'en' : 'fr';
    setLang(next);
    localStorage.setItem(STORAGE_KEY, next);

    const currentPath = window.location.pathname;
    let cleanPath = currentPath;
    if (cleanPath.startsWith('/en')) {
      cleanPath = cleanPath.replace(/^\/en/, '') || '/';
    } else if (cleanPath.startsWith('/fr')) {
      cleanPath = cleanPath.replace(/^\/fr/, '') || '/';
    }

    let newPath = cleanPath;
    if (next === 'en') {
      newPath = cleanPath === '/' ? '/en/' : `/en${cleanPath}`;
    } else {
      newPath = cleanPath === '/' ? '/fr/' : `/fr${cleanPath}`;
    }

    if (newPath !== currentPath) {
      const currentState = window.history.state;
      window.history.replaceState(
        {
          ...(currentState && typeof currentState === 'object' ? currentState : {}),
          irisiScrollY: window.scrollY,
        },
        '',
        currentPath
      );
      window.history.pushState({ irisiScrollY: 0 }, '', newPath + window.location.search + window.location.hash);
      window.dispatchEvent(new Event('irisi:navigate'));
    }
  };

  return { lang, toggleLang };
}
