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
              <span aria-hidden="true" className={isCorrect ? "text-iris" : "text-mist"}>
                {isCorrect ? "✓" : "✗"}
              </span>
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
