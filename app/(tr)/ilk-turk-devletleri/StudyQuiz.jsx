'use client';

import { useRef, useState } from 'react';
import { gradeStudy, questions } from '../../../lib/turk-history-study';
import styles from './study.module.css';

export default function StudyQuiz() {
  const [answers, setAnswers] = useState({});
  const [graded, setGraded] = useState(false);
  const resultRef = useRef(null);
  const firstRef = useRef(null);
  function submit(event) {
    event.preventDefault();
    setGraded(true);
    resultRef.current?.focus();
  }
  function restart() {
    setAnswers({});
    setGraded(false);
    firstRef.current?.focus();
  }
  return <form className={styles.quiz} onSubmit={submit}>
    {questions.map((question, index) => <fieldset className={styles.question} key={question.q}>
      <legend><strong>{index + 1}.</strong> {question.q}</legend>
      {question.options.map((option, choice) => <label className={styles.option} key={option}>
        <input ref={index === 0 && choice === 0 ? firstRef : null} type="radio" name={`study-${index}`} value={choice} required
          checked={answers[index] === choice} aria-disabled={graded || undefined}
          onChange={() => { if (!graded) setAnswers((previous) => ({ ...previous, [index]: choice })); }} />
        <span>{option}</span>
      </label>)}
      {graded && <p className={styles.explanation}><strong>{answers[index] === question.answer ? 'Doğru.' : `Doğru cevap: ${question.options[question.answer]}.`}</strong> {question.why}</p>}
    </fieldset>)}
    <div className={styles.result} tabIndex={-1} ref={resultRef} role="status" aria-live="polite">
      {graded && <strong>{questions.length} soruda {gradeStudy(answers)} doğru.</strong>}
    </div>
    {graded ? <button className={styles.action} type="button" onClick={restart}>Tekrar çöz</button> :
      <button className={styles.action} type="submit">Cevapları kontrol et</button>}
  </form>;
}
