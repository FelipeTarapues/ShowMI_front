'use client'

import { useEffect, useState } from 'react'
import { formatDuration } from '@/lib/spotify/format'
import type { RecommendedTrack } from '@/lib/spotify/types'

const RANK_LABELS = ['#1', '#2', '#3']

export default function PopularClient() {
  const [tracks, setTracks] = useState<RecommendedTrack[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/popular')
        const data = await res.json()
        if (!res.ok) throw new Error(data.error ?? 'No se pudieron cargar las tendencias')
        if (!cancelled) setTracks(data.tracks ?? [])
      } catch (e) {
        if (!cancelled) {
          setTracks([])
          setError(e instanceof Error ? e.message : 'Error al cargar')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [])

  const placeholders = [1, 2, 3]

  return (
    <div style={{ padding: '40px 48px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--purple-light)" strokeWidth="2.5">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
          <polyline points="17 6 23 6 23 12"/>
        </svg>
        <span style={{ color: 'var(--purple-light)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em' }}>
          TOP GLOBAL
        </span>
      </div>

      <h1 style={{
        color: 'var(--text-primary)',
        fontSize: '36px',
        fontWeight: 800,
        marginBottom: '12px',
      }}>
        Tendencias Populares
      </h1>

      <p style={{
        color: 'var(--text-muted)',
        fontSize: '14px',
        lineHeight: 1.6,
        marginBottom: '24px',
        maxWidth: '420px',
      }}>
        Las 3 canciones más populares del momento según Spotify.
      </p>

      {error && (
        <p style={{
          background: 'rgba(220, 60, 80, 0.12)',
          border: '1px solid rgba(220, 60, 80, 0.35)',
          color: '#f0a0a8',
          fontSize: '0.82rem',
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '24px',
        }} role="alert">
          {error}
        </p>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '24px',
      }}>
        {(loading ? placeholders : tracks).map((item, index) => {
          const track = loading ? null : (item as RecommendedTrack)
          const rank = RANK_LABELS[index]

          return (
            <a
              key={track?.id ?? index}
              href={track?.spotifyUrl ?? '#'}
              target={track ? '_blank' : undefined}
              rel={track ? 'noopener noreferrer' : undefined}
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                textDecoration: 'none',
                color: 'inherit',
                opacity: loading ? 0.7 : 1,
                pointerEvents: loading ? 'none' : 'auto',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
            >
              <div style={{
                backgroundColor: '#2A1A4A',
                borderRadius: '8px',
                height: '175px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}>
                {track?.coverUrl ? (
                  <img
                    src={track.coverUrl}
                    alt=""
                    width={320}
                    height={320}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#5B21B6">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                  </svg>
                )}
                {rank && !loading && (
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: 'var(--purple)',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 800,
                    padding: '4px 8px',
                    borderRadius: '6px',
                  }}>
                    {rank}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '4px 0' }}>
                {loading ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div style={{ height: '8px', width: '90px', backgroundColor: '#3A2A5A', borderRadius: '4px' }}/>
                      <div style={{ height: '8px', width: '36px', backgroundColor: '#3A2A5A', borderRadius: '4px' }}/>
                    </div>
                    <div style={{ height: '8px', width: '140px', backgroundColor: '#4A2A7A', borderRadius: '4px' }}/>
                    <div style={{ height: '8px', width: '100px', backgroundColor: '#3A2A5A', borderRadius: '4px' }}/>
                  </>
                ) : track ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                      <p style={{
                        margin: 0,
                        color: 'var(--text-primary)',
                        fontSize: '15px',
                        fontWeight: 700,
                        lineHeight: 1.3,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}>
                        {track.name}
                      </p>
                      <span style={{
                        color: 'var(--text-muted)',
                        fontSize: '12px',
                        flexShrink: 0,
                      }}>
                        {formatDuration(track.durationMs)}
                      </span>
                    </div>
                    <p style={{
                      margin: 0,
                      color: 'var(--purple-light)',
                      fontSize: '13px',
                      fontWeight: 600,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {track.artist}
                    </p>
                    <p style={{
                      margin: 0,
                      color: 'var(--text-muted)',
                      fontSize: '12px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {track.album}
                    </p>
                  </>
                ) : null}
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
