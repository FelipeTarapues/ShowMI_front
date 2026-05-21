'use client'

import { useEffect, useState } from 'react'
import {
  applyA11yPrefs,
  getA11yPrefs,
  saveFontScale,
  saveHighContrast,
  type FontScale,
} from '@/lib/a11y/prefs'
import styles from './A11yPanel.module.css'

export default function A11yPanel() {
  const [open, setOpen] = useState(false)
  const [fontScale, setFontScale] = useState<FontScale>('normal')
  const [highContrast, setHighContrast] = useState(false)

  useEffect(() => {
    const prefs = getA11yPrefs()
    setFontScale(prefs.fontScale)
    setHighContrast(prefs.highContrast)
    applyA11yPrefs(prefs.fontScale, prefs.highContrast)
  }, [])

  const cycleFont = () => {
    const next: FontScale =
      fontScale === 'normal' ? 'large' : fontScale === 'large' ? 'xlarge' : 'normal'
    setFontScale(next)
    saveFontScale(next)
  }

  const toggleContrast = () => {
    const next = !highContrast
    setHighContrast(next)
    saveHighContrast(next)
  }

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="Opciones de accesibilidad"
        title="Accesibilidad"
      >
        <span aria-hidden>♿</span>
        <span className={styles.toggleText}>Accesibilidad</span>
      </button>

      {open && (
        <div
          id="a11y-panel"
          className={styles.panel}
          role="region"
          aria-label="Opciones de accesibilidad"
        >
          <p className={styles.panelTitle}>Accesibilidad</p>
          <p className={styles.panelDesc}>
            Ajustes para facilitar la lectura y la navegación (WCAG).
          </p>

          <button type="button" className={styles.optionBtn} onClick={cycleFont}>
            Tamaño de texto:{' '}
            <strong>
              {fontScale === 'normal' ? 'Normal' : fontScale === 'large' ? 'Grande' : 'Muy grande'}
            </strong>
          </button>

          <button type="button" className={styles.optionBtn} onClick={toggleContrast}>
            Alto contraste: <strong>{highContrast ? 'Activado' : 'Desactivado'}</strong>
          </button>

          <ul className={styles.tips}>
            <li>Tecla <kbd>Tab</kbd> para navegar entre enlaces y botones.</li>
            <li><kbd>Enter</kbd> para activar controles.</li>
            <li><kbd>Esc</kbd> cierra ventanas emergentes.</li>
          </ul>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setOpen(false)}
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  )
}
