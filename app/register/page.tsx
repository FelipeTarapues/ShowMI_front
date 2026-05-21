'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!acceptTerms) {
      setError('Debes aceptar los términos para crear tu cuenta.')
      return
    }

    setSubmitting(true)
    const result = await register({ username, email, password })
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
      padding: '32px 24px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '900px',
        border: '1px solid var(--purple)',
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        overflow: 'hidden',
        minHeight: '520px',
      }}>
        <div style={{
          backgroundColor: 'var(--bg-primary)',
          padding: '48px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '20px',
          borderRight: '1px solid var(--border)',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: '#2A1A4A',
            border: '1px solid var(--purple)',
            borderRadius: '20px',
            padding: '5px 14px',
            width: 'fit-content',
          }}>
            <span style={{ color: 'var(--purple-light)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em' }}>
              OPCIONAL — EXPLORA SIN CUENTA
            </span>
          </div>

          <h1 style={{
            color: 'var(--text-primary)',
            fontSize: '42px',
            fontWeight: 800,
            lineHeight: 1.1,
            margin: 0,
          }}>
            Tu próximo sonido está aquí
          </h1>

          <p style={{
            color: 'var(--text-muted)',
            fontSize: '15px',
            fontStyle: 'italic',
            lineHeight: 1.5,
            margin: 0,
          }}>
            Registrarte guarda tu sesión en este navegador. Puedes usar ShowMI sin cuenta cuando quieras.
          </p>

          <Link
            href="/home"
            style={{
              color: 'var(--purple-light)',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
              width: 'fit-content',
            }}
          >
            Continuar sin registrarse →
          </Link>

          <div style={{ display: 'flex', gap: '20px', marginTop: '4px' }}>
            {['Recomendaciones', 'Comunidad activa'].map((label) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '22px', height: '22px',
                  borderRadius: '50%',
                  border: '2px solid var(--purple)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          backgroundColor: 'var(--bg-surface)',
          padding: '48px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>
              Crear cuenta
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
              Únete a la plataforma ShowMI (opcional)
            </p>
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

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.08em', marginBottom: '6px' }}>
                NOMBRE DE USUARIO
              </label>
              <input
                type="text"
                required
                minLength={3}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ej. Melómano01"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-input)',
                  borderRadius: '8px',
                  padding: '11px 12px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.08em', marginBottom: '6px' }}>
                CORREO ELECTRÓNICO
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-input)',
                  borderRadius: '8px',
                  padding: '11px 12px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.08em', marginBottom: '6px' }}>
                CONTRASEÑA
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--bg-input)',
                    border: '1px solid var(--border-input)',
                    borderRadius: '8px',
                    padding: '11px 38px 11px 12px',
                    color: 'var(--text-primary)',
                    fontSize: '13px',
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
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8B8BA0" strokeWidth="2">
                    {showPassword
                      ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                    }
                  </svg>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '18px' }}>
              <input
                type="checkbox"
                id="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                style={{ accentColor: 'var(--purple)', width: '14px', height: '14px', cursor: 'pointer', marginTop: '2px', flexShrink: 0 }}
              />
              <label htmlFor="terms" style={{ color: 'var(--text-muted)', fontSize: '12px', lineHeight: 1.5, cursor: 'pointer' }}>
                Acepto los{' '}
                <Link href="#" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>Términos de Servicio</Link>
                {' '}y la{' '}
                <Link href="#" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>Política de Privacidad</Link>
                {' '}de ShowMI.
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
                marginBottom: '14px',
                opacity: submitting ? 0.7 : 1,
              }}
            >
              {submitting ? 'Creando cuenta…' : 'Registrarse ahora'}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
