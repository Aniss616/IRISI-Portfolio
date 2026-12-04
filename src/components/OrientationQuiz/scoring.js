export function scoreAnswers(answers, profileKeys) {
  const scores = Object.fromEntries(profileKeys.map(key => [key, 0]));
  for (const profile of answers) {
    if (Object.hasOwn(scores, profile)) scores[profile] += 1;
  }
  return scores;
}

export function calculateQuizResult(answers, profileKeys) {
  const scores = scoreAnswers(answers, profileKeys);
  const key = profileKeys.reduce((winner, candidate) => (scores[candidate] > scores[winner] ? candidate : winner));
  return { scores, key };
}

export function isValidQuizResult(value, profileKeys) {
  if (!value || typeof value !== 'object' || !profileKeys.includes(value.key)) return false;
  if (!value.scores || typeof value.scores !== 'object' || Array.isArray(value.scores)) return false;
  return profileKeys.every(key => Number.isFinite(value.scores[key]) && value.scores[key] >= 0);
}
