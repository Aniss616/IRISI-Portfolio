import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import ModuleQuiz from "./ModuleQuiz.jsx";

// Modal du mini quiz d’un module.
export default function ModuleQuizCard({ quiz, t }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = e => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="pill"
        aria-expanded={open}
        aria-controls="module-quiz-modal"
        onClick={() => setOpen(true)}
      >
        {t.quiz.open}
      </button>

      {open && createPortal(
        <div
          id="module-quiz-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-quiz-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-void/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-[640px] max-h-[85vh] overflow-y-auto overscroll-contain border border-bone/20 bg-void p-6 md:p-8 rounded-[24px] shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-baseline justify-between gap-x-6 gap-y-2 border-b border-bone/10 pb-4">
              <div>
                <p className="eyebrow">{t.quiz.label}</p>
                <h3 id="module-quiz-title" className="h-md mt-1">{t.quiz.title}</h3>
              </div>
              <button
                type="button"
                className="nav-link text-sm"
                onClick={() => setOpen(false)}
              >
                {t.quiz.close} ✕
              </button>
            </div>
            <p className="body-light mt-4 text-sm">{t.quiz.hint}</p>
            <div className="mt-6 module-reveal">
              <ModuleQuiz quiz={quiz} t={t} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}