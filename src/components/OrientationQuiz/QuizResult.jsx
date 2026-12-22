import { useTranslation } from '../../lib/useTranslation.js';
import { fillTemplate } from '../../lib/template.js';

export default function QuizResult({ result, profiles, onReset }) {
  const profile = profiles[result.key];
  const t = useTranslation().orientationQuiz.result;
  const max = Math.max(...Object.values(result.scores));

  return (
    <div aria-live="polite">
      <p className="eyebrow">{fillTemplate(t.profileLabel, { name: profile.name })}</p>
      <h3 className="h-lg mt-4">{profile.metier}</h3>
      <p className="body-light mt-5 max-w-[460px]">{profile.desc}</p>

      <p className="eyebrow mt-10 text-ash">{t.priorities}</p>
      <ul className="mt-4 max-w-[460px]">
        {profile.modules.map(module => (
          <li key={module} className="flex gap-2 border-t border-bone/10 py-3 text-[15px] font-extralight text-mist">
            <span aria-hidden="true" className="text-iris">
              &gt;
            </span>
            {module}
          </li>
        ))}
      </ul>

      <div className="mt-10 max-w-[460px] space-y-3">
        {Object.entries(result.scores)
          .sort((a, b) => b[1] - a[1])
          .map(([key, score]) => (
            <div key={key} className="flex items-center gap-4">
              <span className="w-24 text-[11px] uppercase tracking-[0.12em] text-ash">{profiles[key].name}</span>
              <div className="h-px flex-1 bg-white/10">
                <div className="h-px bg-iris" style={{ width: `${max ? (score / max) * 100 : 0}%` }} />
              </div>
              <span className="num text-[11px] text-ash">{score}</span>
            </div>
          ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <a className="pill" href="#formation">
          {t.viewModules}
        </a>
        <button type="button" className="ghost-link" onClick={onReset}>
          {t.restart}
        </button>
      </div>
    </div>
  );
}
