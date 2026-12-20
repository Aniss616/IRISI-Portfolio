import { useEffect, useMemo, useState } from 'react';
import { calculateQuizResult, isValidQuizResult } from './scoring.js';
import { useTranslation } from '../../lib/useTranslation.js';

const STORAGE_KEY = 'irisi.profil';

export function useOrientationQuiz() {
  const { quiz, profiles } = useTranslation().orientationQuiz;
  const profileKeys = useMemo(() => Object.keys(profiles), [profiles]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (isValidQuizResult(saved, profileKeys)) setResult(saved);
    } catch {
      // Storage can be unavailable; the quiz remains usable without persistence.
    }
  }, [profileKeys]);

  const choose = profile => {
    const nextAnswers = [...answers, profile];
    setAnswers(nextAnswers);
    if (nextAnswers.length < quiz.length) return;

    const nextResult = calculateQuizResult(nextAnswers, profileKeys);
    setResult(nextResult);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextResult));
    } catch {
      // Ignore storage write failures.
    }
  };

  const previous = () => setAnswers(current => current.slice(0, -1));
  const reset = () => {
    setResult(null);
    setAnswers([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal failures.
    }
  };

  return { step: answers.length, result, choose, previous, reset };
}
