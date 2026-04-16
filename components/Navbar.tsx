'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const authRoutes = ['/login', '/register']
const navLinks = [
  { label: 'Explorar', href: '/explorar' },
  { label: 'Foro', href: '/foro' },
  { label: 'Popular', href: '/popular' },
]

export default function Navbar() {
  const pathname = usePathname()
  const isAuthPage = authRoutes.includes(pathname)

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
      <Link href="/home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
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
        <nav style={{ display: 'flex', gap: '4px' }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} style={{
              color: pathname === link.href ? 'var(--text-primary)' : 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: pathname === link.href ? 600 : 400,
              padding: '6px 12px',
              borderRadius: '6px',
              borderBottom: pathname === link.href ? '2px solid var(--purple)' : '2px solid transparent',
            }}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <div style={{
        width: '34px', height: '34px',
        borderRadius: '50%',
        backgroundColor: 'var(--bg-social)',
        border: '1px solid var(--border-input)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--text-muted)">
          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
        </svg>
      </div>
    </header>
  )
}