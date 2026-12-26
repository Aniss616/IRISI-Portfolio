import { useLang } from '../../lib/useLang.js';
import { getTranslations } from '../../lib/useTranslation.js';

export default function LangToggle({ inline = false }) {
  const { lang, toggleLang } = useLang();
  const isEn = lang === 'en';
  const t = getTranslations(lang).langToggle;

  return (
    <button
      type="button"
      aria-label={t.label}
      aria-pressed={isEn}
      title={t.title}
      onClick={toggleLang}
      className={inline ? "nav-link font-mono uppercase" : "lang-toggle font-mono uppercase"}
    >
      <span className="text-[11px] font-medium tracking-[0.08em]">
        {t.text}
      </span>
    </button>
  );
}
