export type SpotifyImage = {
  url: string
  height: number
  width: number
}

export type SpotifyArtist = {
  id: string
  name: string
  genres?: string[]
  images?: SpotifyImage[]
  external_urls?: { spotify: string }
}

export type SpotifyTrack = {
  id: string
  name: string
  preview_url: string | null
  popularity: number
  duration_ms: number
  external_urls: { spotify: string }
  artists: { id: string; name: string }[]
  album: {
    name: string
    images: SpotifyImage[]
  }
}

export type RecommendedTrack = {
  id: string
  name: string
  artist: string
  artistId: string
  album: string
  /** Miniatura (~64px) para listas */
  thumbUrl: string | null
  /** Portada grande (~640px) para el monitor / cards */
  coverUrl: string | null
  previewUrl: string | null
  popularity: number
  /** 0–100: popularidad relativa dentro de la lista cargada */
  matchPercent: number
  durationMs: number
  spotifyUrl: string
}

export type RecommendationsResponse = {
  category: string
  tracks: RecommendedTrack[]
  featured: RecommendedTrack | null
}
