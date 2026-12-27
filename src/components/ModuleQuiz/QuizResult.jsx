function ResultMark({ isCorrect }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
        isCorrect ? "border-iris/45 text-iris" : "border-mist/30 text-ash"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {isCorrect ? <path d="M5 12.5 10 17.5 19 7" /> : <path d="M6.5 6.5 17.5 17.5 M17.5 6.5 6.5 17.5" />}
      </svg>
    </span>
  );
}

export default function QuizResult({ result, quiz, t, onReset, onPrevious }) {
  const total = quiz.questions.length;
  return (
    <div aria-live="polite">
      <p className="eyebrow">{t.quiz.resultEyebrow}</p>
      <h3 className="h-md mt-4">{t.quiz.score} : {result.score} / {total}</h3>

      <ul className="mt-6 max-w-[560px]">
        {quiz.questions.map(question => {
          const chosen = result.answers[question.id];
          const isCorrect = question.options.some(option => option.id === chosen?.id && option.correct);
          const correctOption = question.options.find(option => option.correct);
          return (
            <li
              key={question.id}
              className="flex gap-3 border-t border-bone/10 py-3 text-[15px] font-extralight text-mist last:border-b"
            >
              <ResultMark isCorrect={isCorrect} />
              <div>
                <p>{question.q}</p>
                {!isCorrect && (
                  <p className="mt-1 text-ash">
                    {`${t.quiz.correctAnswer} ${correctOption.label}`}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <button type="button" className="nav-link mr-4" onClick={onPrevious}>{t.quiz.previous}</button>
      <button type="button" className="pill mt-10" onClick={onReset}>
        {t.quiz.restart}
      </button>
    </div>
  );
}
