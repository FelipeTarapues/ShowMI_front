import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getForoReviewById } from '@/app/foro/foroData'
import styles from './album-detail.module.css'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className={styles.ratingStars}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < rating ? styles.starFilled : styles.starEmpty}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default async function AlbumDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const review = getForoReviewById(id)

  if (!review) notFound()

  const bodyParagraphs = [
    `"${review.review}"`,
    ...(review.reviewExtra ? [review.reviewExtra] : []),
  ]

  return (
    <div className={styles.wrapper}>
      <nav className={styles.breadcrumb}>
        <Link href="/home">ShowMI</Link>
        <span className={styles.breadcrumbSep}>›</span>
        <Link href="/foro">Foro</Link>
        <span className={styles.breadcrumbSep}>›</span>
        <span className={styles.breadcrumbCurrent}>{review.album}</span>
      </nav>

      <div className={styles.layout}>
        <div className={styles.left}>
          <div className={styles.albumCover}>
            {review.coverUrl ? (
              <img
                src={review.coverUrl}
                alt={`Portada de ${review.album}`}
                className={styles.coverImg}
                width={400}
                height={400}
              />
            ) : (
              <div
                className={styles.coverPlaceholder}
                style={{ background: review.gradient }}
              >
                <span className={styles.coverIcon}>{review.icon}</span>
              </div>
            )}
          </div>

          <div className={styles.ratingCard}>
            <p className={styles.ratingLabel}>Calificación comunidad</p>
            <div className={styles.ratingRow}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                <span className={styles.ratingScore}>
                  {review.score.toFixed(1)}
                </span>
                <span className={styles.ratingMax}>/5</span>
              </div>
              <StarRating rating={review.rating} />
            </div>
            <p className={styles.ratingDesc}>
              Valoración media de ShowMI para esta reseña en la sección{' '}
              <strong>{review.sectionLabel}</strong>.
            </p>
          </div>

          <div className={styles.previewMeta}>
            <p>
              <span className={styles.previewMetaLabel}>Usuario</span>
              @{review.user}
            </p>
            <p>
              <span className={styles.previewMetaLabel}>Publicado</span>
              {review.time}
            </p>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.badgesRow}>
            <span className={`${styles.badge} ${styles.badgePurple}`}>
              {review.sectionLabel}
            </span>
            <span className={`${styles.badge} ${styles.badgeGray}`}>
              ★ {review.score.toFixed(1)} en el foro
            </span>
            <span className={`${styles.badge} ${styles.badgeGray}`}>
              {review.year} · {review.duration}
            </span>
          </div>

          <div>
            <h1 className={styles.albumTitle}>{review.album}</h1>
            <p className={styles.albumArtist}>{review.artist}</p>
          </div>

          <div className={styles.authorRow}>
            <div className={styles.authorAvatar}>{review.displayName[0]}</div>
            <div>
              <p className={styles.authorName}>{review.displayName}</p>
              <p className={styles.authorVerified}>
                {review.authorRole} · @{review.user}
              </p>
            </div>
          </div>

          <hr className={styles.divider} />

          <div>
            <h2 className={styles.reviewTitle}>Reseña de la comunidad</h2>
            <div className={styles.reviewBody}>
              {bodyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <hr className={styles.divider} />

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

          <Link href="/foro" className={styles.backLink}>
            ← Volver al foro
          </Link>
        </div>
      </div>
    </div>
  )
}
