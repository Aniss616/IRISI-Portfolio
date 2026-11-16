import { useEffect, useState } from "react";
import { PROFILES, QUIZ } from "../data/program.js";

const STORE_KEY = "irisi.profil";

function tally(answers) {
  const scores = { reseau: 0, cloud: 0, data: 0, dev: 0 };
  for (const profile of answers) if (profile) scores[profile] += 1;
  return scores;
}

export default function OrientationQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved?.key && PROFILES[saved.key]) setResult(saved);
    } catch {
      /* stockage indisponible : le test reste utilisable sans persistance */
    }
  }, []);

  function choose(profile) {
    const next = [...answers, profile];
    setAnswers(next);
    if (next.length < QUIZ.length) {
      setStep(next.length);
      return;
    }
    const scores = tally(next);
    const key = Object.keys(scores).sort((a, b) => scores[b] - scores[a])[0];
    const payload = { scores, key };
    setResult(payload);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
  }

  function reset() {
    setResult(null);
    setAnswers([]);
    setStep(0);
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {
      /* ignore */
    }
  }

  if (result) {
    const profile = PROFILES[result.key];
    const max = Math.max(...Object.values(result.scores));
    return (
      <div aria-live="polite">
        <p className="eyebrow">Profil dominant · {profile.name}</p>
        <h3 className="h-lg mt-4">{profile.metier}</h3>
        <p className="body-light mt-5 max-w-[460px]">{profile.desc}</p>

        <p className="eyebrow mt-10 text-ash">Modules à prioriser</p>
        <ul className="mt-4 max-w-[460px]">
          {profile.modules.map((module) => (
            <li
              key={module}
              className="flex gap-2 border-t border-white/10 py-3 text-[15px] font-extralight text-mist"
            >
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
                <span className="w-24 text-[11px] uppercase tracking-[0.12em] text-ash">
                  {PROFILES[key].name}
                </span>
                <div className="h-px flex-1 bg-white/10">
                  <div
                    className="h-px bg-iris"
                    style={{ width: `${max ? (score / max) * 100 : 0}%` }}
                  />
                </div>
                <span className="num text-[11px] text-ash">{score}</span>
              </div>
            ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a className="pill" href="#formation">
            Voir les modules
          </a>
          <button type="button" className="ghost-link" onClick={reset}>
            Refaire le test
          </button>
        </div>
      </div>
    );
  }

  const question = QUIZ[step];

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow num">
          Question {step + 1} / {QUIZ.length}
        </p>
        {step > 0 ? (
          <button
            type="button"
            className="nav-link"
            onClick={() => {
              setAnswers((prev) => prev.slice(0, -1));
              setStep((prev) => prev - 1);
            }}
          >
            Précédent
          </button>
        ) : (
          <span className="text-[11px] uppercase tracking-[0.12em] text-ash">≈ 2 min</span>
        )}
      </div>

      <h3 className="h-md mt-5 max-w-[420px]">{question.q}</h3>

      <ul className="mt-8">
        {question.options.map((option, i) => (
          <li key={option.label}>
            <button
              type="button"
              onClick={() => choose(option.profile)}
              className="group flex w-full items-baseline gap-4 border-t border-white/10 py-4 text-left transition-colors last:border-b hover:border-iris/40"
            >
              <span className="num text-[11px] tracking-[0.12em] text-ash transition-colors group-hover:text-iris">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[16px] font-extralight leading-snug text-mist transition-colors group-hover:text-white">
                {option.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[11px] uppercase tracking-[0.12em] text-ash">
        Résultat conservé localement dans le navigateur
      </p>
    </div>
  );
}
