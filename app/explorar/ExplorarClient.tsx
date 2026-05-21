'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './Explorar.module.css'
import { CATEGORIES, type CategoryName } from '@/lib/spotify/categories'
import { capitalizeLabel, scoreToStars } from '@/lib/spotify/format'
import type { RecommendedTrack, RecommendationsResponse } from '@/lib/spotify/types'

type ApiPayload = RecommendationsResponse & {
  genreLabel?: string
  displayLabel?: string
  searchQuery?: string | null
  artist?: {
    name: string
    genres: string[]
    imageUrl: string | null
    spotifyUrl: string
  } | null
  error?: string
}

export default function ExplorarClient() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [tracks, setTracks] = useState<RecommendedTrack[]>([])
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [genreLabel, setGenreLabel] = useState('Synthwave / Dreamwave')
  const [displayLabel, setDisplayLabel] = useState<string>(CATEGORIES[0])
  const [isSearchMode, setIsSearchMode] = useState(false)
  const [artistProfile, setArtistProfile] = useState<ApiPayload['artist']>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  const category = CATEGORIES[activeCategory]
  const featured = tracks[featuredIndex] ?? null
  const similarTracks = tracks.filter((_, i) => i !== featuredIndex)

  const loadRecommendations = useCallback(async (cat: CategoryName, q?: string) => {
    setLoading(true)
    setError(null)
    setPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }

    try {
      const params = new URLSearchParams({ category: cat })
      if (q?.trim()) params.set('q', q.trim())
      params.set('_', String(Date.now()))

      const res = await fetch(`/api/recommendations?${params}`, { cache: 'no-store' })
      const data: ApiPayload = await res.json()

      if (!res.ok) {
        const msg = data.error ?? 'No se pudieron cargar recomendaciones'
        throw new Error(
          msg.includes('Invalid limit')
            ? 'Reinicia el servidor (Ctrl+C y npm run dev). Spotify solo permite 10 resultados por búsqueda.'
            : msg
        )
      }

      setTracks(data.tracks ?? [])
      setFeaturedIndex(0)
      setGenreLabel(data.genreLabel ?? '')
      setDisplayLabel(data.displayLabel ?? cat)
      setIsSearchMode(Boolean(data.searchQuery))
      setArtistProfile(data.artist ?? null)
    } catch (e) {
      setTracks([])
      setError(e instanceof Error ? e.message : 'Error al cargar música')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRecommendations(category)
  }, [category, refreshKey, loadRecommendations])

  const handleCategoryClick = (index: number) => {
    setActiveCategory(index)
    setSearchQuery('')
    setRefreshKey((k) => k + 1)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    loadRecommendations(category, searchQuery)
  }

  const selectTrack = (track: RecommendedTrack) => {
    const index = tracks.findIndex((t) => t.id === track.id)
    if (index >= 0) setFeaturedIndex(index)
    setPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
  }

  const togglePlay = async () => {
    if (!featured?.previewUrl) return

    if (playing && audioRef.current) {
      audioRef.current.pause()
      setPlaying(false)
      return
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(featured.previewUrl)
      audioRef.current.onended = () => setPlaying(false)
    }

    try {
      await audioRef.current.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  const labelForUi = capitalizeLabel(displayLabel)

  const displayGenre = isSearchMode
    ? labelForUi
    : artistProfile?.genres?.length
      ? artistProfile.genres.join(' / ')
      : genreLabel

  const starCount = featured
    ? scoreToStars(featured.popularity, featured.matchPercent)
    : 0

  const artistQuote = loading
    ? 'Generando recomendaciones…'
    : isSearchMode
      ? `Top picks de «${labelForUi}» según popularidad en Spotify.`
      : `Top picks de ${displayLabel} según popularidad en Spotify.`

  return (
    <div className={styles.wrapper}>

      <form className={styles.searchBox} onSubmit={handleSearchSubmit}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.searchInput}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="¿Qué quieres escuchar hoy? (Ej: Synthwave 80s)"
          disabled={loading}
        />
      </form>

      <div className={styles.catSection}>
        <p className={styles.catLabel}>Categorías de época</p>
        <div className={styles.catList}>
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              type="button"
              className={`${styles.catBtn} ${activeCategory === i ? styles.catBtnActive : ''}`}
              onClick={() => handleCategoryClick(i)}
              disabled={loading && activeCategory === i}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className={styles.errorBanner} role="alert">
          {error.includes('SPOTIFY_PREMIUM_REQUIRED')
            ? 'Spotify exige Premium en la cuenta dueña de tu app (la misma con la que creaste el proyecto en developer.spotify.com). Suscríbete, espera unas horas y reinicia npm run dev.'
            : error.includes('SPOTIFY_CLIENT') || error.includes('SPOTIFY_CLIENT_ID')
              ? 'Faltan credenciales de Spotify. En local usa .env.local; en Vercel agrega SPOTIFY_CLIENT_ID y SPOTIFY_CLIENT_SECRET y haz redeploy.'
              : error}
        </p>
      )}

      <div className={styles.mainLayout}>

        <div>
          <div className={styles.monitorOuter}>
            <div className={styles.monitorScreen}>
              <div className={styles.screenLayout}>
                <div className={styles.screenTop}>
                  {featured?.coverUrl ? (
                    <div className={styles.screenAlbumArt}>
                      <img
                        src={featured.coverUrl}
                        alt=""
                        width={200}
                        height={200}
                      />
                    </div>
                  ) : (
                    <div className={styles.screenAlbumPlaceholder}>♪</div>
                  )}
                </div>

                <div className={styles.screenMeta}>
                  <span className={styles.systemBadge}>
                    {loading ? 'Cargando…' : featured ? 'Recomendado' : 'Sin resultados'}
                  </span>
                  <button
                    type="button"
                    className={styles.playBtn}
                    onClick={togglePlay}
                    disabled={loading || !featured?.previewUrl}
                    title={
                      featured?.previewUrl
                        ? 'Reproducir preview (30s)'
                        : 'Preview no disponible en Spotify'
                    }
                  >
                    {playing ? '⏸' : '▶'}
                  </button>
                  <p className={styles.trackTitle}>
                    {loading
                      ? 'BUSCANDO PISTAS…'
                      : (featured?.name ?? 'Selecciona una categoría').toUpperCase()}
                  </p>
                  <p className={styles.trackSub}>
                    {featured
                      ? `${featured.artist} • ${featured.album}`
                      : category}
                  </p>
                </div>
              </div>

              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: playing ? '65%' : '35%' }}
                />
              </div>
            </div>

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

        <div className={styles.rightPanel}>

          <div className={styles.artistCard}>
            <div className={styles.artistCardHeader}>
              <span className={styles.artistCardTitle}>
                <span className={styles.artistCardIcon}>◉</span>
                Perfil del Artista
              </span>
              {featured?.spotifyUrl && (
                <a
                  href={featured.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.artistCardLink}
                >
                  SPOTIFY →
                </a>
              )}
            </div>

            <div className={styles.artistRow}>
              <div className={styles.artistAvatar}>
                {artistProfile?.imageUrl ? (
                  <img src={artistProfile.imageUrl} alt="" className={styles.artistAvatarImg} />
                ) : (
                  '🎵'
                )}
              </div>
              <div>
                <p className={styles.artistName}>
                  {loading ? '…' : (featured?.artist ?? '—')}
                </p>
                <p className={styles.artistGenre}>{displayGenre}</p>
                <div
                  className={styles.artistStars}
                  title={
                    featured
                      ? `Popularidad: ${featured.popularity > 0 ? featured.popularity : featured.matchPercent}/100`
                      : undefined
                  }
                >
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className={!loading && i <= starCount ? styles.aStar : styles.aStarE}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className={styles.artistQuote}>{artistQuote}</p>
          </div>

          <div className={styles.similarCard}>
            <div className={styles.similarHeader}>
              <span className={styles.similarTitle}>Canciones parecidas</span>
              <span className={styles.similarCount}>
                {loading ? '…' : `${similarTracks.length} pistas`}
              </span>
            </div>

            <div className={styles.songList}>
              {loading && (
                <p className={styles.songEmpty}>Cargando recomendaciones…</p>
              )}
              {!loading && similarTracks.length === 0 && !error && (
                <p className={styles.songEmpty}>No hay más pistas en esta categoría.</p>
              )}
              {similarTracks.map((song) => (
                <button
                  key={song.id}
                  type="button"
                  className={styles.songItem}
                  onClick={() => selectTrack(song)}
                >
                  <div className={styles.songThumb}>
                    {song.thumbUrl ? (
                      <img
                        src={song.thumbUrl}
                        alt=""
                        className={styles.songThumbImg}
                        width={64}
                        height={64}
                      />
                    ) : (
                      '♪'
                    )}
                  </div>
                  <div className={styles.songInfo}>
                    <p className={styles.songName}>{song.name}</p>
                    <p className={styles.songArtist}>{song.artist}</p>
                  </div>
                  <span
                    className={styles.songMatch}
                    title="Qué tan popular es esta pista dentro de la lista cargada (según Spotify). No es un % de similitud musical."
                  >
                    <span className={styles.songMatchLabel}>POP.</span>
                    {song.matchPercent}%
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
