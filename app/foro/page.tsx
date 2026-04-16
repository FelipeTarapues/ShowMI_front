import styles from './Foro.module.css'
import ForoClient from './ForoClient'

export default function ForoPage() {
  return (
    <div className={styles.wrapper}>

      {/* ── HEADER ── */}
      <p className={styles.tag}>Comunidad</p>

      <div className={styles.headerRow}>
        <div className={styles.headerLeft}>
          <h1>Foro ShowMI</h1>
          <p>
            Explora las últimas opiniones de la comunidad, califica tus álbumes
            favoritos y descubre nuevas recomendaciones musicales.
          </p>
        </div>

        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Buscar en el foro..." />
        </div>
      </div>

      {/* ── TABS + CARDS + PAGINATION (Client) ── */}
      <ForoClient />

    </div>
  )
}