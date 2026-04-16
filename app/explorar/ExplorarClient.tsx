'use client'

import { useState } from 'react'
import styles from './Explorar.module.css'

const CATEGORIES = ['Synthwave', 'City Pop', 'Post-Punk', 'Jazz Fusion', 'Disco', 'New Wave']

const SIMILAR_SONGS = [
  { name: 'Running in the Night', artist: 'FM-86 feat. Ollie Wride', match: '88%', color: '#3d1a5e', icon: '♪' },
  { name: 'On the Run',           artist: 'Timecop1983',             match: '84%', color: '#5e1a1a', icon: '♫' },
  { name: 'Ocean Drive',          artist: 'Miami Nights 1984',       match: '79%', color: '#1a3a5e', icon: '◈' },
]

export default function ExplorarClient() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [playing, setPlaying] = useState(false)

  return (
    <div className={styles.wrapper}>

      {/* Search */}
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="¿Qué quieres escuchar hoy? (Ej: Synthwave 80s)"
        />
      </div>

      {/* Categories */}
      <div className={styles.catSection}>
        <p className={styles.catLabel}>Categorías de época</p>
        <div className={styles.catList}>
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              className={`${styles.catBtn} ${activeCategory === i ? styles.catBtnActive : ''}`}
              onClick={() => setActiveCategory(i)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main layout */}
      <div className={styles.mainLayout}>

        {/* MONITOR */}
        <div>
          <div className={styles.monitorOuter}>
            <div className={styles.monitorScreen}>
              {/* Background */}
              <div className={styles.screenBg}>
                <div className={styles.gridLines} />
                <div className={styles.neonArch} />
              </div>

              {/* Content */}
              <div className={styles.screenContent}>
                <span className={styles.systemBadge}>System Ready</span>
                <button
                  className={styles.playBtn}
                  onClick={() => setPlaying(p => !p)}
                >
                  {playing ? '⏸' : '▶'}
                </button>
                <p className={styles.trackTitle}>MIDNIGHT CITY LIGHTS</p>
                <p className={styles.trackSub}>The Midnight • Endless Summer</p>
              </div>

              {/* Progress */}
              <div className={styles.progressBar}>
                <div className={styles.progressFill} />
              </div>
            </div>

            {/* Monitor base */}
            <div className={styles.monitorBase}>
              <div className={styles.monitorControls}>
                <div className={styles.monitorBtn} />
                <div className={styles.monitorBtn} />
              </div>
              <span className={styles.monitorBrand}>CRT-TECH X1</span>
              <div className={styles.monitorSlider} />
            </div>
          </div>
          <div className={styles.monitorStand} />
        </div>

        {/* RIGHT PANEL */}
        <div className={styles.rightPanel}>

          {/* Artist card */}
          <div className={styles.artistCard}>
            <div className={styles.artistCardHeader}>
              <span className={styles.artistCardTitle}>
                <span className={styles.artistCardIcon}>◉</span>
                Perfil del Artista
              </span>
              <a href="#" className={styles.artistCardLink}>AÑADIR →</a>
            </div>

            <div className={styles.artistRow}>
              <div className={styles.artistAvatar}>🕶</div>
              <div>
                <p className={styles.artistName}>The Midnight</p>
                <p className={styles.artistGenre}>Synthwave / Dreamwave</p>
                <div className={styles.artistStars}>
                  {[1,2,3,4].map(i => <span key={i} className={styles.aStar}>★</span>)}
                  <span className={styles.aStarE}>★</span>
                </div>
              </div>
            </div>

            <p className={styles.artistQuote}>
              "Especialistas en capturar la esencia melancólica de los años 80 con una producción moderna y pulida."
            </p>
          </div>

          {/* Similar songs */}
          <div className={styles.similarCard}>
            <div className={styles.similarHeader}>
              <span className={styles.similarTitle}>Canciones parecidas</span>
              <a href="#" className={styles.similarLink}>EXPLORAR MÁS</a>
            </div>

            <div className={styles.songList}>
              {SIMILAR_SONGS.map((song) => (
                <div key={song.name} className={styles.songItem}>
                  <div className={styles.songThumb} style={{ background: song.color }}>
                    {song.icon}
                  </div>
                  <div className={styles.songInfo}>
                    <p className={styles.songName}>{song.name}</p>
                    <p className={styles.songArtist}>{song.artist}</p>
                  </div>
                  <span className={styles.songMatch}>{song.match}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}