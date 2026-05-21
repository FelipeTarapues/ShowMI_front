'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FooterInfoModal, { type FooterInfoKey } from './FooterInfoModal'
import styles from './Footer.module.css'

export default function Footer() {
  const pathname = usePathname()
  const isAuthPage = pathname === '/login' || pathname === '/register'
  const [infoModal, setInfoModal] = useState<FooterInfoKey | null>(null)

  if (isAuthPage) {
    return (
      <footer style={{
        backgroundColor: 'var(--bg-navbar)',
        borderTop: '1px solid var(--border)',
        padding: '16px 24px',
        textAlign: 'center',
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '8px' }}>
          <Link href="/home" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>
            Explorar sin cuenta
          </Link>
          {' · '}
          <Link href="/register" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>
            Crear cuenta (opcional)
          </Link>
        </p>
        <nav style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          {(['privacidad', 'terminos', 'soporte'] as const).map((key) => (
            <button
              key={key}
              type="button"
              className={styles.infoLink}
              onClick={() => setInfoModal(key)}
            >
              {key === 'privacidad' ? 'Privacidad' : key === 'terminos' ? 'Términos de Servicio' : 'Soporte'}
            </button>
          ))}
        </nav>
        <FooterInfoModal type={infoModal} onClose={() => setInfoModal(null)} />
      </footer>
    )
  }

  return (
    <>
      <footer style={{
        backgroundColor: 'var(--bg-navbar)',
        borderTop: '1px solid var(--border)',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px', height: '24px',
            backgroundColor: 'var(--purple-logo)',
            borderRadius: '5px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '13px', fontWeight: 500 }}>ShowMI</span>
        </div>

        <nav style={{ display: 'flex', gap: '20px' }}>
          <button
            type="button"
            className={styles.infoLink}
            onClick={() => setInfoModal('privacidad')}
          >
            Privacidad
          </button>
          <button
            type="button"
            className={styles.infoLink}
            onClick={() => setInfoModal('terminos')}
          >
            Términos
          </button>
          <button
            type="button"
            className={styles.infoLink}
            onClick={() => setInfoModal('soporte')}
          >
            Soporte
          </button>
        </nav>

        <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
          © {new Date().getFullYear()} ShowMI Recommendations
        </span>
      </footer>

      <FooterInfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </>
  )
}
