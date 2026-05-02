import React from 'react'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        Code<span>Morph</span>
      </div>
      <p className={styles.tagline}>Code Explainer That Teaches Like a Story</p>
    </header>
  )
}
