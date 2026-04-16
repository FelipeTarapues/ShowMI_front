import Link from 'next/link'
import styles from './album-detail.module.css'

// En producción estos datos vendrían de params + fetch
const review = {
  album: 'Echoes of Silence',
  artist: 'The Velvet Underground Reborn',
  year: '2023',
  duration: '54 min',
  genre: 'Post-Rock / Ambient',
  label: 'Deep Violet Records',
  score: 4.5,
  author: {
    name: 'Alex Muse',
    role: 'CRÍTICO VERIFICADO',
    img: '',
  },
  body: [
    '"Echoes of Silence" es una obra maestra introspectiva que explora los límites del sonido ambiente mezclado con texturas orgánicas. La producción destaca por su atmósfera minimalista y el uso experimental de sintetizadores analógicos.',
    'A diferencia de sus trabajos anteriores, este álbum se siente como un viaje personal hacia el vacío, donde cada silencio está tan meticulosamente planeado como cada nota. Es, sin duda, uno de los lanzamientos más influyentes del último trimestre en la plataforma ShowMI.',
  ],
  ratingDesc:
    'Esta obra ha sido destacada por la comunidad de ShowMI por su impecable diseño sonoro y profundidad lírica.',
}

function StarRating({ score }: { score: number }) {
  const full  = Math.floor(score)
  const hasHalf = score % 1 >= 0.5
  const empty = 5 - full - (hasHalf ? 1 : 0)
  return (
    <div className={styles.ratingStars}>
      {Array.from({ length: full  }).map((_, i) => <span key={`f${i}`} className={styles.starFilled}>★</span>)}
      {hasHalf && <span className={styles.starHalf}>★</span>}
      {Array.from({ length: empty }).map((_, i) => <span key={`e${i}`} className={styles.starEmpty}>★</span>)}
    </div>
  )
}

export default function AlbumDetailPage() {
  return (
    <div className={styles.wrapper}>

      {/* ── BREADCRUMB ── */}
      <nav className={styles.breadcrumb}>
        <Link href="/">ShowMI</Link>
        <span className={styles.breadcrumbSep}>›</span>
        <Link href="/foro">Reseñas</Link>
        <span className={styles.breadcrumbSep}>›</span>
        <span className={styles.breadcrumbCurrent}>Detalle</span>
      </nav>

      {/* ── MAIN LAYOUT ── */}
      <div className={styles.layout}>

        {/* LEFT */}
        <div className={styles.left}>

          {/* Cover */}
          <div className={styles.albumCover}>
            <div className={styles.coverPlaceholder}>
              <div className={styles.coverIcon}>○</div>
            </div>
          </div>

          {/* Rating card */}
          <div className={styles.ratingCard}>
            <p className={styles.ratingLabel}>Calificación</p>
            <div className={styles.ratingRow}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                <span className={styles.ratingScore}>{review.score}</span>
                <span className={styles.ratingMax}>/5</span>
              </div>
              <StarRating score={review.score} />
            </div>
            <p className={styles.ratingDesc}>{review.ratingDesc}</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.right}>

          {/* Badges */}
          <div className={styles.badgesRow}>
            <span className={`${styles.badge} ${styles.badgePurple}`}>Reseña Destacada</span>
            <span className={`${styles.badge} ${styles.badgeGray}`}>{review.year} · {review.duration}</span>
          </div>

          {/* Title */}
          <div>
            <h1 className={styles.albumTitle}>{review.album}</h1>
            <p className={styles.albumArtist}>{review.artist}</p>
          </div>

          {/* Author */}
          <div className={styles.authorRow}>
            <div className={styles.authorAvatar}>
              {review.author.img
                ? <img src={review.author.img} alt={review.author.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : review.author.name[0]
              }
            </div>
            <div>
              <p className={styles.authorName}>{review.author.name}</p>
              <p className={styles.authorVerified}>{review.author.role}</p>
            </div>
          </div>

          <hr className={styles.divider} />

          {/* Review body */}
          <div>
            <h2 className={styles.reviewTitle}>Análisis del Crítico</h2>
            <div className={styles.reviewBody}>
              {review.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>

          <hr className={styles.divider} />

          {/* Meta */}
          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <p className={styles.metaLabel}>Género principal</p>
              <p className={styles.metaValue}>{review.genre}</p>
            </div>
            <div className={styles.metaItem}>
              <p className={styles.metaLabel}>Sello discográfico</p>
              <p className={styles.metaValue}>{review.label}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}