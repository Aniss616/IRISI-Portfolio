import { PROFILES, QUIZ } from '../../data/program.js';
import QuizQuestion from './QuizQuestion.jsx';
import QuizResult from './QuizResult.jsx';
import { useOrientationQuiz } from './useOrientationQuiz.js';

export default function OrientationQuiz() {
  const { step, result, choose, previous, reset } = useOrientationQuiz();
  if (result) return <QuizResult result={result} profiles={PROFILES} onReset={reset} />;

  return (
    <QuizQuestion
      question={QUIZ[step]}
      step={step}
      total={QUIZ.length}
      onChoose={choose}
      onPrevious={previous}
    />
  );
}
