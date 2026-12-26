export default function QuizQuestion({ question, step, total, answer, dispatch, t }) {
  const correct = question.options.find(option => option.correct);
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow num">
          {t.quiz.questionPrefix} {step + 1} / {total}
        </p>
        {step > 0 ? (
          <button type="button" className="nav-link" onClick={() => dispatch('previous')}>
            {t.quiz.previous}
          </button>
        ) : (
          <span className="text-[11px] uppercase tracking-[0.12em] text-ash">{total} questions</span>
        )}
      </div>

      <fieldset className="mt-5 min-w-0">
        <legend className="h-md max-w-[420px]">{question.q}</legend>
        {question.options.map(option => (
          <label key={option.id} className="flex cursor-pointer items-baseline gap-4 border-t border-bone/10 py-4 text-mist hover:text-bone">
            <input type="radio" name="answer" value={option.id} checked={answer?.id === option.id}
              onChange={() => dispatch(option.id)} className="accent-iris" />
            {option.label}
          </label>
        ))}
      </fieldset>
      {answer?.submitted ? (
        <div aria-live="polite">
          <p>{answer.id === correct.id ? t.quiz.correct : t.quiz.incorrect}</p>
          <p>{t.quiz.correctAnswer} {correct.label}</p>
          <button className="pill mt-4" type="button" onClick={() => dispatch("next")}>
            {step + 1 === total ? t.quiz.score : t.quiz.next}
          </button>
        </div>
      ) : (
        <button className="pill mt-4 disabled:opacity-50" type="button" disabled={!answer} onClick={() => dispatch("submit")}>
          {t.quiz.submit}
        </button>
      )}
    </div>
  );
}
