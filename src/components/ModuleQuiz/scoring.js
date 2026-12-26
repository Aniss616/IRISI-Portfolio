export function scoreQuiz(questions, answers) {
  return questions.filter(question => {
    const answer = answers[question.id];
    return answer?.submitted && question.options.some(option => option.id === answer.id && option.correct);
  }).length;
}
