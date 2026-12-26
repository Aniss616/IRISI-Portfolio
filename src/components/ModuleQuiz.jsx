import { useId, useState } from 'react';
import { initialQuiz, quizScore, quizTransition } from './moduleQuizState.js';

const COPY = {
  fr: { previous: 'Précédent', title: 'Mini quiz', progress: 'Question', submit: 'Valider', next: 'Question suivante', restart: 'Recommencer', correct: 'Bonne réponse.', incorrect: 'Réponse incorrecte.', score: 'Score final', choose: 'Choisissez une réponse.' },
  en: { previous: 'Previous', title: 'Mini quiz', progress: 'Question', submit: 'Submit', next: 'Next question', restart: 'Restart', correct: 'Correct answer.', incorrect: 'Incorrect answer.', score: 'Final score', choose: 'Choose an answer.' },
};

export default function ModuleQuiz({ questions, lang = 'fr' }) {
  const panelId = useId();
  const [expanded, setExpanded] = useState(true);
  const [quiz, setQuiz] = useState(initialQuiz);
  const { step, answers } = quiz;
  const t = COPY[lang] ?? COPY.fr;
  const question = questions[step];
  const answer = answers[question?.id];
  if (!questions.length) return null;

  const dispatch = action => setQuiz(current => quizTransition(current, action, questions));
  const submit = event => {
    event.preventDefault();
    dispatch('submit');
  };

  return (
    <section aria-label={t.title} className="mt-12 border-t border-bone/10 pt-8 pb-12">
      <h2 className="h-md">
        <button type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded(value => !value)}>
          {t.title} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
      </h2>
      <div id={panelId} hidden={!expanded}>
        {step > 0 && (
          <button type="button" className="ghost-link mt-4" onClick={() => dispatch('previous')}>{t.previous}</button>
        )}
        {step === questions.length ? (
          <div aria-live="polite" className="mt-6">
            <p className="text-mist">{t.score} : {quizScore(questions, answers)} / {questions.length}</p>
            <button type="button" className="pill mt-5" onClick={() => dispatch('restart')}>{t.restart}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 max-w-2xl">
            <p className="eyebrow text-ash">{t.progress} {step + 1} / {questions.length}</p>
            <fieldset className="mt-4 min-w-0">
              <legend className="text-[20px] text-bone">{question.prompt}</legend>
              <div className="mt-4 space-y-2">
                {question.choices.map(choice => (
                  <label key={choice.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-bone/20 px-4 py-3 text-mist has-[:checked]:border-iris has-[:checked]:text-bone focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-iris">
                    <input type="radio" name="answer" value={choice.id} checked={answer?.id === choice.id} onChange={() => dispatch(choice.id)} className="mt-1 accent-iris" />
                    <span>{choice.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {answer?.submitted ? (
              <div aria-live="polite" className="mt-5 text-mist">
                <p>{answer.id === question.answer ? t.correct : t.incorrect}</p>
                <p>{question.explanation}</p>
                <button type="button" className="pill mt-5" onClick={() => dispatch('next')}>{step + 1 === questions.length ? t.score : t.next}</button>
              </div>
            ) : (
              <button type="submit" disabled={!answer} className="pill mt-5 disabled:cursor-not-allowed disabled:opacity-50">{t.submit}</button>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
