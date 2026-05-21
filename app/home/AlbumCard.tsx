import Link from 'next/link'
import styles from './home.module.css'

interface AlbumCardProps {
  id: string
  title: string
  artist: string
  coverUrl: string
  gradient?: string
  icon?: string
}

export default function AlbumCard({
  id,
  title,
  artist,
  coverUrl,
  gradient,
  icon,
}: AlbumCardProps) {
  return (
    <Link href={`/album/${id}`} className={styles.albumCard}>
      <div className={styles.albumImgWrapper}>
        {coverUrl ? (
          <img src={coverUrl} alt={title} className={styles.albumImg} />
        ) : (
          <div
            className={styles.albumImgFallback}
            style={{ background: gradient }}
          >
            {icon ?? '♪'}
          </div>
        )}
      </div>
      <p className={styles.albumTitle}>{title}</p>
      <p className={styles.albumArtist}>{artist}</p>
    </Link>
  )
}
