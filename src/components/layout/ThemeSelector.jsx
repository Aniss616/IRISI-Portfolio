import { useTheme } from '../../lib/useTheme.js';

export default function ThemeSelector() {
  const { preference, setPreference } = useTheme();
  return (
    <select
      aria-label="Thème d’affichage"
      value={preference}
      onChange={event => setPreference(event.target.value)}
      className="theme-selector font-mono text-[10px] text-bone"
    >
      <option value="system">Système</option>
      <option value="light">Clair</option>
      <option value="dark">Sombre</option>
    </select>
  );
}
