import React, { useState } from 'react'
import Header from './components/Header'
import ApiKeyInput from './components/ApiKeyInput'
import CodeEditor from './components/CodeEditor'
import StoryPanel from './components/StoryPanel'
import QuizPanel from './components/QuizPanel'
import ConceptsPanel from './components/ConceptsPanel'
import { explainCode } from './utils/api'
import { SNIPPETS, MODES } from './utils/snippets'
import styles from './App.module.css'

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('cm_api_key') || '')
  const [code, setCode] = useState(SNIPPETS.fibonacci.code)
  const [language, setLanguage] = useState(SNIPPETS.fibonacci.lang)
  const [mode, setMode] = useState('story')
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  function saveApiKey(key) {
    setApiKey(key)
    if (key) localStorage.setItem('cm_api_key', key)
    else localStorage.removeItem('cm_api_key')
  }

  async function handleExplain() {
    if (!code.trim()) return
    if (!apiKey) { setError('Please add your Anthropic API key first.'); return }

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const data = await explainCode({ code, language, mode, apiKey })
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <ApiKeyInput apiKey={apiKey} onSave={saveApiKey} />

        {error && (
          <div className={styles.errorBanner}>
            <span>⚠</span> {error}
          </div>
        )}

        <div className={styles.topGrid}>
          <CodeEditor
            code={code}
            language={language}
            onCodeChange={setCode}
            onLanguageChange={setLanguage}
          />
          <StoryPanel result={result} isLoading={isLoading} />
        </div>

        <div className={styles.actionBar}>
          <button
            className={styles.explainBtn}
            onClick={handleExplain}
            disabled={isLoading || !code.trim()}
          >
            {isLoading ? '✦ Narrating...' : '✦ Tell the Story'}
          </button>

          <div className={styles.modeTabs}>
            {MODES.map(m => (
              <button
                key={m.id}
                className={`${styles.modeTab} ${mode === m.id ? styles.modeActive : ''}`}
                onClick={() => setMode(m.id)}
                title={m.desc}
              >
                {m.label}
              </button>
            ))}
          </div>

          {result && (
            <button
              className={styles.clearBtn}
              onClick={() => { setResult(null); setError(null) }}
            >
              Clear
            </button>
          )}
        </div>

        <div className={styles.bottomGrid}>
          <QuizPanel quiz={result?.quiz} />
          <ConceptsPanel concepts={result?.concepts} />
        </div>
      </main>

      <footer className={styles.footer}>
        <p>
          Built with React + Vite · Powered by Claude AI ·{' '}
          <span className={styles.footerName}>CodeMorph by Harsha V. Dodamani</span>
        </p>
      </footer>
    </div>
  )
}
