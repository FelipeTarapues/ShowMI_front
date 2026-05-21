import Link from 'next/link'
import styles from './album-detail.module.css'

export default function AlbumNotFound() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.albumTitle}>Reseña no encontrada</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Esta reseña no existe o el enlace es incorrecto.
      </p>
      <Link href="/foro" className={styles.backLink}>
        ← Volver al foro
      </Link>
    </div>
  )
}
