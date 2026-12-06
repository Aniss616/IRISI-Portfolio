/* Light-first fallbacks: used before the stylesheet loads and when
   `getComputedStyle` is unavailable. Keep in sync with `src/index.css`. */
const FALLBACK_THEME = {
  background: "#fdf0d5",
  surface: "#fdf0d5",
  primary: "#61210f",
  primaryHover: "#4a180a",
  textPrimary: "#61210f",
  textSecondary: "#6b2a16",
  textTertiary: "#8a4a2e",
  border: "rgba(97, 33, 15, 0.18)",
  focus: "#61210f",
  onPrimary: "#fdf0d5",
  accentWarm: "#7b3019",
  accentSecondary: "#a97a55",
  semester1: "#61210f",
  semester2: "#6e2814",
  semester3: "#7b3019",
  semester4: "#88381e",
  semester5: "#954023",
  semester6: "#a24828",
};

export function resolveTheme() {
  if (typeof document === "undefined") return FALLBACK_THEME;

  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;

  return {
    background: read("--color-background", FALLBACK_THEME.background),
    surface: read("--color-surface", FALLBACK_THEME.surface),
    primary: read("--color-brand-primary", FALLBACK_THEME.primary),
    primaryHover: read("--color-brand-primary-hover", FALLBACK_THEME.primaryHover),
    textPrimary: read("--color-text-primary", FALLBACK_THEME.textPrimary),
    textSecondary: read("--color-text-secondary", FALLBACK_THEME.textSecondary),
    textTertiary: read("--color-text-tertiary", FALLBACK_THEME.textTertiary),
    border: read("--color-border", FALLBACK_THEME.border),
    focus: read("--color-focus", FALLBACK_THEME.focus),
    onPrimary: read("--color-on-primary", FALLBACK_THEME.onPrimary),
    accentWarm: read("--color-accent-warm", FALLBACK_THEME.accentWarm),
    accentSecondary: read("--color-accent-secondary", FALLBACK_THEME.accentSecondary),
    semester1: read("--color-semester-1", FALLBACK_THEME.semester1),
    semester2: read("--color-semester-2", FALLBACK_THEME.semester2),
    semester3: read("--color-semester-3", FALLBACK_THEME.semester3),
    semester4: read("--color-semester-4", FALLBACK_THEME.semester4),
    semester5: read("--color-semester-5", FALLBACK_THEME.semester5),
    semester6: read("--color-semester-6", FALLBACK_THEME.semester6),
  };
}
