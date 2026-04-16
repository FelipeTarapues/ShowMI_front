'use client'

import Link from 'next/link'
import styles from './home.module.css'

interface AlbumCardProps {
  id: number
  title: string
  artist: string
  img: string
}

export default function AlbumCard({ id, title, artist, img }: AlbumCardProps) {
  return (
    <Link href={`/album/${id}`} className={styles.albumCard}>
      <div className={styles.albumImgWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt={title}
          className={styles.albumImg}
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).src =
              `https://placehold.co/200x200/1A1A27/8B8BA0?text=${encodeURIComponent(title)}`
          }}
        />
      </div>
      <p className={styles.albumTitle}>{title}</p>
      <p className={styles.albumArtist}>{artist}</p>
    </Link>
  )
}