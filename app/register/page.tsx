'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)

  return (
    <div style={{
      minHeight: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
    }}>
      {/* Contenedor con borde */}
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
        {/* Columna izquierda */}
        <div style={{
          backgroundColor: 'var(--bg-primary)',
          padding: '48px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '20px',
          borderRight: '1px solid var(--border)',
        }}>
          {/* Badge */}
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
              DESCUBRE TU MÚSICA
            </span>
          </div>

          {/* Título */}
          <h1 style={{
            color: 'var(--text-primary)',
            fontSize: '42px',
            fontWeight: 800,
            lineHeight: 1.1,
            margin: 0,
          }}>
            Tu próximo sonido está aquí
          </h1>

          {/* Cita */}
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '15px',
            fontStyle: 'italic',
            lineHeight: 1.5,
            margin: 0,
          }}>
            "Si no sabes que escuchar, atrévete a explorar"
          </p>

          {/* Badges inferiores */}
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

        {/* Columna derecha */}
        <div style={{
          backgroundColor: 'var(--bg-surface)',
          padding: '48px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>
              Crear cuenta
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
              Únete a la plataforma ShowMI
            </p>
          </div>

          {/* Nombre de usuario */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.08em', marginBottom: '6px' }}>
              NOMBRE DE USUARIO
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8B8BA0" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input
                type="text"
                placeholder="Ej. Melómano01"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-input)',
                  borderRadius: '8px',
                  padding: '11px 12px 11px 38px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.08em', marginBottom: '6px' }}>
              CORREO ELECTRÓNICO
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8B8BA0" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <input
                type="email"
                placeholder="tu@email.com"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-input)',
                  borderRadius: '8px',
                  padding: '11px 12px 11px 38px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Contraseña */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.08em', marginBottom: '6px' }}>
              CONTRASEÑA
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8B8BA0" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-input)',
                  borderRadius: '8px',
                  padding: '11px 38px 11px 38px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
              <button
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

          {/* Términos */}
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

          {/* Botón */}
          <button style={{
            width: '100%',
            backgroundColor: 'var(--purple)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '13px',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: '14px',
          }}>
            Registrarse ahora
          </button>

          {/* Link login */}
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