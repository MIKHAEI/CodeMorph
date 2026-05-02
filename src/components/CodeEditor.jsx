import React from 'react'
import { SNIPPETS, LANGUAGES } from '../utils/snippets'
import styles from './CodeEditor.module.css'

export default function CodeEditor({ code, language, onCodeChange, onLanguageChange }) {
  function loadSnippet(key) {
    const s = SNIPPETS[key]
    onCodeChange(s.code)
    onLanguageChange(s.lang)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.snippetRow}>
        <span className={styles.tryLabel}>Try:</span>
        {Object.entries(SNIPPETS).map(([key, s]) => (
          <button key={key} className={styles.snippetBtn} onClick={() => loadSnippet(key)}>
            {s.label}
          </button>
        ))}
      </div>

      <div className={styles.editorBox}>
        <div className={styles.editorHeader}>
          <div className={styles.dots}>
            <span className={`${styles.dot} ${styles.red}`} />
            <span className={`${styles.dot} ${styles.yellow}`} />
            <span className={`${styles.dot} ${styles.green}`} />
          </div>
          <select
            className={styles.langSelect}
            value={language}
            onChange={e => onLanguageChange(e.target.value)}
          >
            {LANGUAGES.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <div className={styles.lineCount}>
            {code.split('\n').length} lines
          </div>
        </div>

        <div className={styles.editorBody}>
          <div className={styles.lineNumbers} aria-hidden="true">
            {code.split('\n').map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <textarea
            className={styles.textarea}
            value={code}
            onChange={e => onCodeChange(e.target.value)}
            placeholder={"// Paste any code here...\n// CodeMorph will narrate it as a story"}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
          />
        </div>
      </div>
    </div>
  )
}
