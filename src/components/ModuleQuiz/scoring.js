// Score d’un mini quiz : le nombre de réponses correctes.
export function scoreQuiz(answers) {
  return answers.filter(option => option && option.correct).length;
}
