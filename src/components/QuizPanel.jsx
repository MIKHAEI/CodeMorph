import React, { useState, useEffect } from 'react'
import styles from './QuizPanel.module.css'

export default function QuizPanel({ quiz }) {
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    setSelected(null)
    setRevealed(false)
  }, [quiz])

  if (!quiz) {
    return (
      <div className={styles.panel}>
        <div className={styles.sectionTitle}>Quick Quiz</div>
        <p className={styles.empty}>Questions will appear after explaining your code...</p>
      </div>
    )
  }

  function handleSelect(i) {
    if (revealed) return
    setSelected(i)
    setRevealed(true)
  }

  function getOptClass(i) {
    if (!revealed) return styles.opt
    if (i === quiz.correct) return `${styles.opt} ${styles.correct}`
    if (i === selected && i !== quiz.correct) return `${styles.opt} ${styles.wrong}`
    return `${styles.opt} ${styles.dimmed}`
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sectionTitle}>Quick Quiz</div>
      <p className={styles.question}>{quiz.question}</p>

      <div className={styles.options}>
        {quiz.options.map((opt, i) => (
          <button
            key={i}
            className={getOptClass(i)}
            onClick={() => handleSelect(i)}
          >
            <span className={styles.optLetter}>
              {String.fromCharCode(65 + i)}
            </span>
            <span className={styles.optText}>{opt}</span>
          </button>
        ))}
      </div>

      {revealed && (
        <div className={`${styles.explanation} ${selected === quiz.correct ? styles.expCorrect : styles.expWrong}`}>
          <span className={styles.expIcon}>
            {selected === quiz.correct ? '✓' : '✗'}
          </span>
          {quiz.explanation}
        </div>
      )}
    </div>
  )
}
