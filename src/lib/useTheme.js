import { useSyncExternalStore } from 'react';
import { resolveTheme } from './theme.js';

const fallback = Object.freeze({ preference: 'system', resolved: 'dark' });
const getStore = () => typeof window !== 'undefined' ? window.irisiTheme : undefined;
const subscribe = listener => getStore()?.subscribe(listener) ?? (() => {});
const getSnapshot = () => getStore()?.getSnapshot() ?? fallback;

export function useTheme() {
  const state = useSyncExternalStore(subscribe, getSnapshot, () => fallback);
  return { ...state, colors: resolveTheme(), setPreference: value => getStore()?.setPreference(value) };
}
