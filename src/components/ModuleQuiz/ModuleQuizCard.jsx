import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import LangToggle from "../layout/LangToggle.jsx";
import ModuleQuiz from "./ModuleQuiz.jsx";

export default function ModuleQuizCard({ id, open, onClose, quiz, t }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return createPortal(
    <dialog ref={dialog} id={id} aria-labelledby={id + "-title"} onCancel={onClose}
      className="m-auto w-[min(640px,calc(100%-2rem))] max-h-[85vh] overscroll-contain border border-bone/20 bg-void text-bone rounded-[24px] shadow-2xl backdrop:bg-void/80 backdrop:backdrop-blur-sm"
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div data-lenis-prevent className="p-6 md:p-8">
        <div className="flex flex-wrap items-baseline gap-4 border-b border-bone/10 pb-4">
          <div className="mr-auto">
            <p className="eyebrow">{t.quiz.label}</p>
            <h3 id={id + "-title"} className="h-md mt-1">{t.quiz.title}</h3>
          </div>
          <LangToggle inline />
          <button type="button" className="nav-link text-sm" onClick={onClose}>
            {t.quiz.close} ✕
          </button>
        </div>
        <p className="body-light mt-4 text-sm">{t.quiz.hint}</p>
        <div className="mt-6 module-reveal">
          <ModuleQuiz quiz={quiz} t={t} />
        </div>
      </div>
    </dialog>,
    document.body
  );
}
