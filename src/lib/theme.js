/* Dark fallbacks (the default theme): used before the stylesheet loads and when
   `getComputedStyle` is unavailable. Keep in sync with `src/index.css`. */
const FALLBACK_THEME = {
  background: "#000000",
  surface: "#000000",
  primary: "#8052ff",
  primaryHover: "#6d3ff2",
  textPrimary: "#ffffff",
  textSecondary: "#9a9a9a",
  textTertiary: "#bdbdbd",
  border: "rgba(255, 255, 255, 0.1)",
  focus: "#8052ff",
  onPrimary: "#ffffff",
  accentWarm: "#ffb829",
  accentSecondary: "#15846e",
  semester1: "#8052ff",
  semester2: "#15846e",
  semester3: "#ffb829",
  semester4: "#6f8dff",
  semester5: "#2fae8c",
  semester6: "#a06bff",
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
