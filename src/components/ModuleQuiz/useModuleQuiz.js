import { useState } from "react";
import { scoreQuiz } from "./scoring.js";

// Mini quiz d’un module : une question à la fois, navigation avant/arrière,
// et score affiché une fois les questions répondues.
export function useModuleQuiz(quiz) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const choose = option => {
    const nextAnswers = [...answers, option];
    setAnswers(nextAnswers);
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep >= quiz.questions.length) {
      setResult({ answers: nextAnswers, score: scoreQuiz(nextAnswers) });
    }
  };

  const previous = () => {
    setStep(current => Math.max(0, current - 1));
    setAnswers(current => current.slice(0, -1));
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return { step, result, choose, previous, reset };
}
