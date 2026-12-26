import { getTranslations } from '../../lib/useTranslation.js';
import { useLang } from '../../lib/useLang.js';

export default function LangToggle() {
  const { lang, toggleLang } = useLang();
  const { switchLanguage } = getTranslations(lang);
  const isEn = lang === 'en';

  return (
    <button
      type="button"
      aria-label={switchLanguage}
      aria-pressed={isEn}
      title={switchLanguage}
      onClick={toggleLang}
      className="lang-toggle font-mono uppercase"
    >
      <span className="text-[11px] font-medium tracking-[0.08em]">
        {isEn ? 'FR' : 'EN'}
      </span>
    </button>
  );
}
