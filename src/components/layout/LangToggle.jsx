import { useLang } from '../../lib/useLang.js';

export default function LangToggle() {
  const { lang, toggleLang } = useLang();
  const isEn = lang === 'en';

  return (
    <button
      type="button"
      aria-label={isEn ? 'Switch to French' : 'Passer en anglais'}
      aria-pressed={isEn}
      title={isEn ? 'Switch to FR' : 'Passer à EN'}
      onClick={toggleLang}
      className="lang-toggle font-mono uppercase"
    >
      <span className="text-[11px] font-medium tracking-[0.08em]">
        {isEn ? 'FR' : 'EN'}
      </span>
    </button>
  );
}
