import React, { useState } from 'react'
import { useTypewriter } from '../hooks/useTypewriter'
import styles from './StoryPanel.module.css'

export default function StoryPanel({ result, isLoading }) {
  const [currentLineIdx, setCurrentLineIdx] = useState(0)
  const { displayed, isDone } = useTypewriter(result?.explanation || '', 10)

  const lines = result?.lineNarratives || []

  function stepLine(dir) {
    setCurrentLineIdx(i => Math.max(0, Math.min(lines.length - 1, i + dir)))
  }

  if (isLoading) {
    return (
      <div className={styles.panel}>
        <div className={styles.loadingState}>
          <div className={styles.loadBar}>
            <div className={styles.loadFill} />
          </div>
          <p className={styles.loadText}>Weaving your code into a story...</p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className={styles.panel}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📖</div>
          <p className={styles.emptyText}>Your code's story awaits...</p>
          <p className={styles.emptyHint}>Paste code on the left and hit "Tell the Story"</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.storyTitle}>{result.title}</h2>

      <div className={styles.storyBody}>
        <p className={styles.storyText}>
          {displayed}
          {!isDone && <span className={styles.cursor} />}
        </p>
      </div>

      {isDone && lines.length > 0 && (
        <div className={styles.stepper}>
          <div className={styles.stepperLabel}>Line by line</div>
          <div className={styles.stepperRow}>
            <button
              className={styles.stepBtn}
              onClick={() => stepLine(-1)}
              disabled={currentLineIdx === 0}
            >‹</button>

            <div className={styles.stepContent}>
              <code className={styles.stepCode}>
                {lines[currentLineIdx]?.line}
              </code>
              <p className={styles.stepNarrative}>
                {lines[currentLineIdx]?.narrative}
              </p>
            </div>

            <button
              className={styles.stepBtn}
              onClick={() => stepLine(1)}
              disabled={currentLineIdx === lines.length - 1}
            >›</button>
          </div>
          <div className={styles.stepCount}>
            {currentLineIdx + 1} / {lines.length}
          </div>
        </div>
      )}
    </div>
  )
}
