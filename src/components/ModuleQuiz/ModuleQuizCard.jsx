import { useState } from "react";
import ModuleQuiz from "./ModuleQuiz.jsx";

// Carte « mini quiz » d’un module. Le quiz est replié par défaut pour
// garder la page d’un module sur un seul écran ; l’ouverture est explicite.
export default function ModuleQuizCard({ quiz, t }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-12 border border-bone/10 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div>
          <p className="eyebrow">{t.quiz.label}</p>
          <h3 className="h-md mt-2">{t.quiz.title}</h3>
        </div>
        <button
          type="button"
          className="nav-link"
          aria-expanded={open}
          aria-controls="module-quiz"
          onClick={() => setOpen(value => !value)}
        >
          {open ? t.quiz.close : t.quiz.open}
        </button>
      </div>
      <p className="body-light mt-4 max-w-[560px]">{t.quiz.hint}</p>
      {open && (
        <div id="module-quiz" className="mt-6">
          <ModuleQuiz quiz={quiz} t={t} />
        </div>
      )}
    </div>
  );
}
