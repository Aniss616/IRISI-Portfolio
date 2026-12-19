import { useId } from 'react';
import { useTheme } from '../../lib/useTheme.js';
import { useTranslation } from '../../lib/useTranslation.js';

// The mark is a developer at a computer, and the screen carries the mode: a sun
// in light, a crescent in dark. Keeping the sky out of the scene is what makes
// it readable at 26px inside a 40px control.

function Sun() {
  return (
    <g>
      <circle cx="22" cy="13.4" r="1.9" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        <path d="M22 9.9v.9M22 15.9v.9M18.5 13.4h.9M24.6 13.4h.9" />
        <path d="M19.5 10.9l.65.65M23.85 15.25l.65.65M24.5 10.9l-.65.65M20.15 15.25l-.65.65" />
      </g>
    </g>
  );
}

function Crescent({ maskId }) {
  return (
    <g>
      {/* Mask values are alpha only, so they are theme-independent. */}
      <mask id={maskId}>
        <rect width="32" height="32" fill="#fff" />
        <circle cx="23.5" cy="11" r="1.9" fill="#000" />
      </mask>
      <circle cx="22" cy="13.4" r="2.4" fill="currentColor" mask={`url(#${maskId})`} />
    </g>
  );
}

export default function ThemeToggle() {
  const { resolved, setPreference } = useTheme();
  const t = useTranslation().themeToggle;
  const dark = resolved === 'dark';
  // useId emits colons, which url(#…) cannot reference safely.
  const maskId = `theme-moon-${useId().replace(/:/g, '')}`;

  return (
    <button
      type="button"
      aria-label={t.label}
      aria-pressed={dark}
      title={dark ? t.toLight : t.toDark}
      onClick={() => setPreference(dark ? 'light' : 'dark')}
      className="theme-toggle"
    >
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <g
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M2.8 24.2h26.4" />
          <circle cx="8.4" cy="14" r="3" />
          <path d="M3.9 24.2a4.5 4.5 0 0 1 9 0" />
          <rect x="15.6" y="8.2" width="12.6" height="11.2" rx="1.9" />
          <path d="M21.9 19.4v4.8" />
        </g>
        {dark ? <Crescent maskId={maskId} /> : <Sun />}
      </svg>
    </button>
  );
}
