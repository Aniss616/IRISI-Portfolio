import { useModuleQuiz } from "./useModuleQuiz.js";
import QuizQuestion from "./QuizQuestion.jsx";
import QuizResult from "./QuizResult.jsx";

export default function ModuleQuiz({ quiz, t }) {
  const { step, answers, result, dispatch } = useModuleQuiz(quiz);
  if (result) {
    return <QuizResult result={result} quiz={quiz} t={t} onReset={() => dispatch('restart')} onPrevious={() => dispatch('previous')} />;
  }
  return (
    <QuizQuestion
      question={quiz.questions[step]}
      step={step}
      total={quiz.questions.length}
      answer={answers[quiz.questions[step].id]}
      dispatch={dispatch}
      t={t}
    />
  );
}
