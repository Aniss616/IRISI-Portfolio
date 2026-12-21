import { useState } from 'react';

const COPY = {
  fr: { title: 'Mini quiz', progress: 'Question', submit: 'Valider', next: 'Question suivante', restart: 'Recommencer', correct: 'Bonne réponse.', incorrect: 'Réponse incorrecte.', score: 'Score final', choose: 'Choisissez une réponse.' },
  en: { title: 'Mini quiz', progress: 'Question', submit: 'Submit', next: 'Next question', restart: 'Restart', correct: 'Correct answer.', incorrect: 'Incorrect answer.', score: 'Final score', choose: 'Choose an answer.' },
};

export default function ModuleQuiz({ questions, lang = 'fr' }) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const t = COPY[lang] ?? COPY.fr;
  const question = questions[step];
  if (questions.length === 0) return null;

  const submit = event => {
    event.preventDefault();
    if (submitted || selected === null) return;
    if (selected === question.answer) setScore(value => value + 1);
    setSubmitted(true);
  };
  const advance = () => {
    setStep(value => value + 1);
    setSelected(null);
    setSubmitted(false);
  };
  const restart = () => {
    setStep(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
  };

  return (
    <section aria-label={t.title} className="mt-12 border-t border-bone/10 pt-8 pb-12">
      <h2 className="h-md">{t.title}</h2>
      {step === questions.length ? (
        <div aria-live="polite" className="mt-6">
          <p className="text-mist">{t.score} : {score} / {questions.length}</p>
          <button type="button" className="pill mt-5" onClick={restart}>{t.restart}</button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6 max-w-2xl">
          <p className="eyebrow text-ash">{t.progress} {step + 1} / {questions.length}</p>
          <fieldset className="mt-4 min-w-0">
            <legend className="text-[20px] text-bone">{question.prompt}</legend>
            <div className="mt-4 space-y-2">
              {question.choices.map((choice, index) => (
                <label key={choice} className="flex cursor-pointer items-start gap-3 rounded-xl border border-bone/20 px-4 py-3 text-mist has-[:checked]:border-iris has-[:checked]:text-bone focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-iris">
                  <input type="radio" name="answer" value={index} checked={selected === index} disabled={submitted} onChange={() => setSelected(index)} className="mt-1 accent-iris" />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {submitted ? (
            <div aria-live="polite" className="mt-5 text-mist">
              <p>{selected === question.answer ? t.correct : t.incorrect}</p>
              <p>{question.explanation}</p>
              <button type="button" className="pill mt-5" onClick={advance}>{step + 1 === questions.length ? t.score : t.next}</button>
            </div>
          ) : (
            <button type="submit" disabled={selected === null} className="pill mt-5 disabled:cursor-not-allowed disabled:opacity-50">{t.submit}</button>
          )}
        </form>
      )}
    </section>
  );
}
