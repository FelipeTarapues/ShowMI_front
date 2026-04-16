'use client'

import { useState } from 'react'
import styles from './Foro.module.css'

const TABS = [
  { label: 'Populares', icon: '🔥' },
  { label: 'Recientes',  icon: '🕐' },
  { label: 'Top Crítica', icon: '⭐' },
]

const REVIEWS = [
  {
    id: 1,
    album: 'Midnight Echoes',
    artist: 'Visual Nomad',
    rating: 4,
    review: '"Una obra maestra de la producción minimalista. Cada capa sonora se siente deliberada y emocionalmente...',
    user: 'MELODIANOIR',
    time: 'Hace 2h',
    img: '',
    score: 4.8,
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  },
  {
    id: 2,
    album: 'Urban Jungle',
    artist: 'The District',
    rating: 3,
    review: '"Interesante mezcla de jazz y trap, aunque por momentos el ritmo se vuelve repetitivo. Recomendado para...',
    user: 'SOFIA_VIBE',
    time: 'Hace 5h',
    img: '',
    score: 3.5,
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #1e1e3f 50%, #252550 100%)',
  },
  {
    id: 3,
    album: 'Static Dreams',
    artist: 'Analog Soul',
    rating: 5,
    review: '"Simplemente perfecto. La calidez del sonido analógico en este álbum es algo que no se escucha todos los...',
    user: 'VINYL_COLLECTOR',
    time: 'Ayer',
    img: '',
    score: 5.0,
    gradient: 'linear-gradient(135deg, #1a0a3e 0%, #2d1b69 50%, #4c1d95 100%)',
  },
  {
    id: 4,
    album: 'Neon Nights',
    artist: 'Sinth Machine',
    rating: 4,
    review: '"Un viaje futurista que rinde homenaje a los 80 sin sentirse anticuado. Los sintetizadores son brutales."',
    user: 'RETRO_WAVE',
    time: 'Ayer',
    img: '',
    score: 4.2,
    gradient: 'linear-gradient(135deg, #2d0a4e 0%, #5b21b6 50%, #7c3aed 100%)',
  },
]

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>★</span>
      ))}
    </div>
  )
}

function AlbumPlaceholder({ gradient, icon }: { gradient: string; icon: string }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: gradient,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '2.5rem', opacity: 0.8,
    }}>
      {icon}
    </div>
  )
}

const ICONS = ['○', '≋', '〰', '⌇']

export default function ForoClient() {
  const [activeTab, setActiveTab] = useState(0)
  const [activePage, setActivePage] = useState(1)

  return (
    <>
      {/* Tabs + Filter */}
      <div className={styles.controlsRow}>
        <div className={styles.tabs}>
          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              className={`${styles.tab} ${activeTab === i ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(i)}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>
        <button className={styles.filterBtn}>
          ☰ Filtrar por género
        </button>
      </div>

      {/* Cards */}
      <div className={styles.grid}>
        {REVIEWS.map((r, i) => (
          <div key={r.id} className={styles.card}>
            <div className={styles.cardImgWrapper}>
              <AlbumPlaceholder gradient={r.gradient} icon={ICONS[i]} />
              <span className={styles.cardBadge}>★ {r.score.toFixed(1)}</span>
            </div>
            <div className={styles.cardBody}>
              <p className={styles.cardAlbum}>{r.album}</p>
              <p className={styles.cardArtist}>{r.artist}</p>
              <StarRating rating={r.rating} />
              <p className={styles.cardReview}>{r.review}</p>
              <div className={styles.cardFooter}>
                <div className={styles.cardUser}>
                  <div className={styles.avatar}>{r.user[0]}</div>
                  <span>@{r.user.toLowerCase()}</span>
                </div>
                <span className={styles.cardTime}>{r.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className={styles.pagination}>
        <button className={styles.pageBtn} onClick={() => setActivePage(p => Math.max(1, p - 1))}>‹</button>
        {[1, 2, 3].map(n => (
          <button
            key={n}
            className={`${styles.pageBtn} ${activePage === n ? styles.pageBtnActive : ''}`}
            onClick={() => setActivePage(n)}
          >
            {n}
          </button>
        ))}
        <span className={styles.pageDots}>...</span>
        <button
          className={`${styles.pageBtn} ${activePage === 15 ? styles.pageBtnActive : ''}`}
          onClick={() => setActivePage(15)}
        >
          15
        </button>
        <button className={styles.pageBtn} onClick={() => setActivePage(p => Math.min(15, p + 1))}>›</button>
      </div>
    </>
  )
}
