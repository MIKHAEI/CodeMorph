import React, { useState } from 'react'
import styles from './ApiKeyInput.module.css'

export default function ApiKeyInput({ apiKey, onSave }) {
  const [value, setValue] = useState(apiKey || '')
  const [visible, setVisible] = useState(false)

  function handleSave() {
    if (value.trim()) onSave(value.trim())
  }

  if (apiKey) {
    return (
      <div className={styles.savedBar}>
        <span className={styles.dot} />
        <span className={styles.savedText}>API key connected</span>
        <button className={styles.changeBtn} onClick={() => onSave('')}>Change</button>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.icon}>🔑</div>
        <div className={styles.content}>
          <p className={styles.label}>Enter your Gemini API Key to begin — it's free</p>
          <p className={styles.sub}>
            Get your free key at{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">
              aistudio.google.com
            </a>
            {' '}· 1,500 free requests/day · no credit card · key stays in your browser only.
          </p>
        </div>
        <div className={styles.inputRow}>
          <input
            type={visible ? 'text' : 'password'}
            className={styles.input}
            placeholder="AIza..."
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
          />
          <button className={styles.eyeBtn} onClick={() => setVisible(v => !v)}>
            {visible ? '🙈' : '👁'}
          </button>
          <button className={styles.saveBtn} onClick={handleSave}>
            Connect
          </button>
        </div>
      </div>
    </div>
  )
}
