import { useModuleQuiz } from "./useModuleQuiz.js";
import QuizQuestion from "./QuizQuestion.jsx";
import QuizResult from "./QuizResult.jsx";

export default function ModuleQuiz({ quiz, t }) {
  const { step, result, choose, previous, reset } = useModuleQuiz(quiz);
  if (result) {
    return <QuizResult result={result} quiz={quiz} t={t} onReset={reset} />;
  }
  return (
    <QuizQuestion
      question={quiz.questions[step]}
      step={step}
      total={quiz.questions.length}
      onChoose={choose}
      onPrevious={previous}
      t={t}
    />
  );
}
