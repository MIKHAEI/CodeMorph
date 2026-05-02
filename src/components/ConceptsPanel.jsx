import React from 'react'
import styles from './ConceptsPanel.module.css'

export default function ConceptsPanel({ concepts }) {
  return (
    <div className={styles.panel}>
      <div className={styles.sectionTitle}>Concepts Detected</div>

      {!concepts || concepts.length === 0 ? (
        <p className={styles.empty}>Key concepts will appear here...</p>
      ) : (
        <div className={styles.tags}>
          {concepts.map((c, i) => (
            <span
              key={i}
              className={`${styles.tag} ${i % 3 === 0 ? styles.tagGold : ''}`}
            >
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
