import Link from 'next/link'
import { getFeaturedForoAlbums } from '@/app/foro/foroData'
import styles from './home.module.css'
import AlbumCard from './AlbumCard'

export default function HomePage() {
  const featuredAlbums = getFeaturedForoAlbums()

  return (
    <div className={styles.wrapper}>

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Tu próxima obsesión<br />
          <span className={styles.heroAccent}>musical empieza aquí.</span>
        </h1>
        <p className={styles.heroSub}>
          Recomendaciones curadas por la comunidad y álbumes que definen el momento.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>✦</span>
            Álbumes destacados
          </h2>
          <Link href="/foro" className={styles.seeAll}>
            Ver todo →
          </Link>
        </div>

        <div className={styles.albumsGrid}>
          {featuredAlbums.map((album) => (
            <AlbumCard
              key={album.id}
              id={album.id}
              title={album.album}
              artist={album.artist}
              coverUrl={album.coverUrl}
              gradient={album.gradient}
              icon={album.icon}
            />
          ))}
        </div>
      </section>

    </div>
  )
}
