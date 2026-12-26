import { getTranslations } from '../../lib/useTranslation.js';
import { useLang } from '../../lib/useLang.js';
import { getTranslations } from '../../lib/useTranslation.js';

export default function LangToggle() {
  const { lang, toggleLang } = useLang();
  const { switchLanguage } = getTranslations(lang);
  const isEn = lang === 'en';
  const t = getTranslations(lang).langToggle;

  return (
    <button
      type="button"
<<<<<<< HEAD
      aria-label={t.label}
      aria-pressed={isEn}
      title={t.title}
=======
      aria-label={switchLanguage}
      aria-pressed={isEn}
      title={switchLanguage}
>>>>>>> feature/issues-12-14
      onClick={toggleLang}
      className="lang-toggle font-mono uppercase"
    >
      <span className="text-[11px] font-medium tracking-[0.08em]">
        {t.text}
      </span>
    </button>
  );
}
