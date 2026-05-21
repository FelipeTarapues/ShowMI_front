'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from './AuthProvider'

const authRoutes = ['/login', '/register']
const navLinks = [
  { label: 'Explorar', href: '/explorar' },
  { label: 'Foro', href: '/foro' },
  { label: 'Popular', href: '/popular' },
]

export default function Navbar() {
  const pathname = usePathname()
  const isAuthPage = authRoutes.includes(pathname)
  const { user, loading, logout } = useAuth()

  return (
    <header style={{
      backgroundColor: 'var(--bg-navbar)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      height: '52px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <Link href="/home" aria-label="ShowMI, ir al inicio" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '28px', height: '28px',
          backgroundColor: 'var(--purple-logo)',
          borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
        </div>
        <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '15px' }}>ShowMI</span>
      </Link>

      {!isAuthPage && (
        <nav aria-label="Navegación principal" style={{ display: 'flex', gap: '4px' }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              style={{
              color: pathname === link.href ? 'var(--text-primary)' : 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: pathname === link.href ? 600 : 400,
              padding: '6px 12px',
              borderRadius: '6px',
              borderBottom: pathname === link.href ? '2px solid var(--purple)' : '2px solid transparent',
            }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {!isAuthPage && !loading && !user && (
          <>
            <Link
              href="/login"
              style={{
                color: 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 500,
              }}
            >
              Entrar
            </Link>
            <Link
              href="/register"
              style={{
                backgroundColor: 'var(--purple)',
                color: '#fff',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600,
                padding: '6px 14px',
                borderRadius: '6px',
              }}
            >
              Registrarse
            </Link>
          </>
        )}

        {!isAuthPage && !loading && user && (
          <>
            <span style={{
              color: 'var(--text-primary)',
              fontSize: '13px',
              fontWeight: 600,
            }}>
              @{user.username}
            </span>
            <button
              type="button"
              onClick={logout}
              style={{
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                fontSize: '12px',
                padding: '5px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Salir
            </button>
          </>
        )}

        {isAuthPage && (
          <Link
            href="/home"
            style={{
              color: 'var(--purple-light)',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            Explorar sin cuenta →
          </Link>
        )}
      </div>
    </header>
  )
}
