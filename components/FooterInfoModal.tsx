'use client'

import { useEffect } from 'react'
import styles from './Footer.module.css'

export type FooterInfoKey = 'privacidad' | 'terminos' | 'soporte'

const INFO: Record<
  FooterInfoKey,
  { title: string; paragraphs: string[] }
> = {
  privacidad: {
    title: 'Privacidad',
    paragraphs: [
      'En ShowMI respetamos tu información. Las cuentas opcionales se guardan solo en tu navegador (localStorage) para esta demo.',
      'No vendemos tus datos. Las búsquedas musicales usan la API de Spotify con credenciales del servidor; no compartimos tu contraseña con terceros.',
      'Puedes borrar tu sesión con «Salir» o limpiando los datos del sitio en tu navegador.',
    ],
  },
  terminos: {
    title: 'Términos de uso',
    paragraphs: [
      'ShowMI es una plataforma de descubrimiento musical y reseñas de la comunidad, con fines educativos y de entretenimiento.',
      'El contenido musical proviene de Spotify y de opiniones de usuarios; no garantizamos disponibilidad continua de pistas o previews.',
      'Al usar el foro y las reseñas, te comprometes a publicar contenido respetuoso. ShowMI puede actualizar estas condiciones sin previo aviso.',
    ],
  },
  soporte: {
    title: 'Soporte',
    paragraphs: [
      '¿Problemas con la música? Revisa que tengas conexión y que la API de Spotify esté configurada en el proyecto.',
      'Si no puedes iniciar sesión, comprueba que te registraste en el mismo navegador donde guardaste la cuenta.',
      'Para dudas del proyecto: explora sin cuenta desde el inicio, visita el foro o contacta al equipo de ShowMI en tu institución o repositorio del curso.',
    ],
  },
}

type Props = {
  type: FooterInfoKey | null
  onClose: () => void
}

export default function FooterInfoModal({ type, onClose }: Props) {
  useEffect(() => {
    if (!type) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [type, onClose])

  if (!type) return null

  const content = INFO[type]

  return (
    <div
      className={styles.modalOverlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="footer-modal-title"
      onClick={onClose}
    >
      <div
        className={styles.modalBox}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.modalClose}
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>
        <h2 id="footer-modal-title" className={styles.modalTitle}>
          {content.title}
        </h2>
        <div className={styles.modalBody}>
          {content.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <button type="button" className={styles.modalBtn} onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  )
}
