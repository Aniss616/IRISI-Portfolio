import QuizQuestion from './QuizQuestion.jsx';
import QuizResult from './QuizResult.jsx';
import { useOrientationQuiz } from './useOrientationQuiz.js';
import { useTranslation } from '../../lib/useTranslation.js';

export default function OrientationQuiz() {
  const { quiz, profiles } = useTranslation().orientationQuiz;
  const { step, result, choose, previous, reset } = useOrientationQuiz();
  if (result) return <QuizResult result={result} profiles={profiles} onReset={reset} />;

  return (
    <QuizQuestion
      question={quiz[step]}
      step={step}
      total={quiz.length}
      onChoose={choose}
      onPrevious={previous}
    />
  );
}
