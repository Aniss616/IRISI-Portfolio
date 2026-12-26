import { useId, useState } from "react";
import ModuleQuizCard from "./ModuleQuiz/ModuleQuizCard.jsx";

export default function ModuleQuiz({ quiz, t }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <section aria-label={t.quiz.label}>
      <button type="button" className="pill" aria-expanded={open} aria-controls={id}
        aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {t.quiz.open}
      </button>
      <ModuleQuizCard id={id} open={open} onClose={() => setOpen(false)} quiz={quiz} t={t} />
    </section>
  );
}
