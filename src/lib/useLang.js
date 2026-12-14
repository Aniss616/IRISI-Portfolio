import { useSyncExternalStore } from 'react';
import { navigate, useLocation } from '../router.js';
import {
  LANG_STORAGE_KEY,
  langFromPath,
  pathForLang,
  readSavedLang,
  resolveLang,
  writeSavedLang,
} from './lang.js';

const listeners = new Set();
let storageHandler = null;

const emit = () => listeners.forEach(listener => listener());

function subscribe(listener) {
  listeners.add(listener);
  if (!storageHandler && typeof window !== 'undefined') {
    storageHandler = event => {
      if (event.key === LANG_STORAGE_KEY || event.key === null) emit();
    };
    window.addEventListener('storage', storageHandler);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size && storageHandler) {
      window.removeEventListener('storage', storageHandler);
      storageHandler = null;
    }
  };
}

const getSnapshot = () => {
  if (typeof window === 'undefined') return 'fr';
  return resolveLang(window.location.pathname, readSavedLang());
};

const getServerSnapshot = () => 'fr';

export function useLang() {
  const { pathname } = useLocation();
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lang = langFromPath(pathname) ?? snapshot;

  const toggleLang = () => {
    const next = lang === 'fr' ? 'en' : 'fr';
    writeSavedLang(next);
    emit();

    const currentPath = window.location.pathname;
    const targetPath = pathForLang(currentPath, next);
    const target = `${targetPath}${window.location.search}${window.location.hash}`;
    const current = `${currentPath}${window.location.search}${window.location.hash}`;
    if (target !== current) navigate(target, { preserveScroll: true });
  };

  return { lang, toggleLang };
}
