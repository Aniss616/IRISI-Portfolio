export const initialQuiz = { step: 0, answers: {} };

export function quizTransition(state, action, questions) {
  const { step, answers } = state;
  if (action === 'restart') return initialQuiz;
  if (action === 'previous') return step ? { ...state, step: step - 1 } : state;

  const question = questions[step];
  if (!question) return state;
  const answer = answers[question.id];
  if (action === 'next' && answer?.submitted) return { ...state, step: step + 1 };

  if (action === 'submit') {
    if (!answer || answer.submitted) return state;
    return { step, answers: { ...answers, [question.id]: { ...answer, submitted: true } } };
  }
  if (question.choices.some(choice => choice.id === action)) {
    return { step, answers: { ...answers, [question.id]: { id: action, submitted: false } } };
  }
  return state;
}

export function quizScore(questions, answers) {
  return questions.filter(question => {
    const answer = answers[question.id];
    return answer?.submitted && answer.id === question.answer;
  }).length;
}
