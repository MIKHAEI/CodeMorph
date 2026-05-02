import { useState, useEffect, useRef } from 'react'

export function useTypewriter(text, speed = 12) {
  const [displayed, setDisplayed] = useState('')
  const [isDone, setIsDone] = useState(false)
  const indexRef = useRef(0)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!text) {
      setDisplayed('')
      setIsDone(false)
      return
    }

    setDisplayed('')
    setIsDone(false)
    indexRef.current = 0

    timerRef.current = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1))
        indexRef.current++
      } else {
        clearInterval(timerRef.current)
        setIsDone(true)
      }
    }, speed)

    return () => clearInterval(timerRef.current)
  }, [text, speed])

  return { displayed, isDone }
}
