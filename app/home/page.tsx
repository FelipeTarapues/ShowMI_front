import Link from 'next/link'
import styles from './home.module.css'
import AlbumCard from './AlbumCard'

const featuredAlbums = [
  { id: 1, title: 'Visions of Night', artist: 'Solar Schoes',    img: '/albums/1.jpg' },
  { id: 2, title: 'The Jazz Room',    artist: 'Midnight Quartet', img: '/albums/2.jpg' },
  { id: 3, title: 'Velvet Static',    artist: 'Electric Dreams',  img: '/albums/3.jpg' },
  { id: 4, title: 'Pure Signal',      artist: 'Lush Resonance',   img: '/albums/4.jpg' },
  { id: 5, title: 'Deep State',       artist: 'Modulator',        img: '/albums/5.jpg' },
]

export default function HomePage() {
  return (
    <div className={styles.wrapper}>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Tu próxima obsesión<br />
          <span className={styles.heroAccent}>musical empieza aquí.</span>
        </h1>
        <p className={styles.heroSub}>
          Recomendaciones curadas por la comunidad y álbumes que definen el momento.
        </p>
      </section>

      {/* ── ÁLBUMES DESTACADOS ── */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>✦</span>
            Álbumes destacados
          </h2>
          <Link href="/explorar" className={styles.seeAll}>Ver todo →</Link>
        </div>

        <div className={styles.albumsGrid}>
          {featuredAlbums.map((album) => (
            <AlbumCard key={album.id} {...album} />
          ))}
        </div>
      </section>

    </div>
  )
}