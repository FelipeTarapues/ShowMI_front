'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const footerLinks = [
  { label: 'Privacidad', href: '#' },
  { label: 'Términos', href: '#' },
  { label: 'Soporte', href: '#' },
]

export default function Footer() {
  const pathname = usePathname()
  const isAuthPage = pathname === '/login' || pathname === '/register'

  if (isAuthPage) {
    return (
      <footer style={{
        backgroundColor: 'var(--bg-navbar)',
        borderTop: '1px solid var(--border)',
        padding: '16px 24px',
        textAlign: 'center',
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '8px' }}>
          ¿No tienes una cuenta?{' '}
          <Link href="/register" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>
            Únete a la comunidad ShowMI
          </Link>
        </p>
        <nav style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          {['Privacidad', 'Términos de Servicio', 'Cookies'].map((label) => (
            <Link key={label} href="#" style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '12px',
            }}>
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    )
  }

  return (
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
        {footerLinks.map((link) => (
          <Link key={link.label} href={link.href} style={{
            color: 'var(--text-muted)',
            textDecoration: 'none',
            fontSize: '12px',
          }}>
            {link.label}
          </Link>
        ))}
      </nav>

      <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
        © 2024 ShowMI Recommendations
      </span>
    </footer>
  )
}