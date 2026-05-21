'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [keepSession, setKeepSession] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    const result = await login({ email, password })
    setSubmitting(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    router.push('/home')
  }

  return (
    <div style={{
      minHeight: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 16px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '460px',
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '40px 36px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h1 style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
            Inicia Sesión
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>
            Opcional — puedes usar ShowMI sin iniciar sesión
          </p>
          <Link
            href="/home"
            style={{
              display: 'inline-block',
              marginTop: '10px',
              color: 'var(--purple-light)',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Continuar sin cuenta →
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <p style={{
              background: 'rgba(220, 60, 80, 0.12)',
              border: '1px solid rgba(220, 60, 80, 0.35)',
              color: '#f0a0a8',
              fontSize: '12px',
              padding: '10px 12px',
              borderRadius: '8px',
              marginBottom: '14px',
            }} role="alert">
              {error}
            </p>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '13px', marginBottom: '8px' }}>
              Correo electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@showmi.com"
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-input)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-primary)',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '13px', marginBottom: '8px' }}>
              Contraseña
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-input)',
                  borderRadius: '8px',
                  padding: '12px 40px 12px 12px',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8B8BA0" strokeWidth="2">
                  {showPassword
                    ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                    : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                  }
                </svg>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <input
              type="checkbox"
              id="keepSession"
              checked={keepSession}
              onChange={(e) => setKeepSession(e.target.checked)}
              style={{ accentColor: 'var(--purple)', width: '14px', height: '14px', cursor: 'pointer' }}
            />
            <label htmlFor="keepSession" style={{ color: 'var(--text-muted)', fontSize: '13px', cursor: 'pointer' }}>
              Mantener sesión iniciada
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              backgroundColor: 'var(--purple)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '13px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: submitting ? 'wait' : 'pointer',
              marginBottom: '16px',
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? 'Entrando…' : 'Entrar a ShowMI →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>
          ¿No tienes cuenta?{' '}
          <Link href="/register" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>
            Regístrate gratis
          </Link>
        </p>
      </div>
    </div>
  )
}
