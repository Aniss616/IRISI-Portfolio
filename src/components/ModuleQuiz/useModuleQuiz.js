import { useState } from "react";
import { initialQuiz, quizTransition } from "../moduleQuizState.js";
import { scoreQuiz } from "./scoring.js";

export function useModuleQuiz({ questions }) {
  const [state, setState] = useState(initialQuiz);
  const { step, answers } = state;
  const dispatch = action => setState(current => quizTransition(current, action, questions));
  const result = step === questions.length ? { answers, score: scoreQuiz(questions, answers) } : null;

  return { step, answers, result, dispatch };
}
