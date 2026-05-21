import type { RecommendedTrack, SpotifyArtist, SpotifyTrack } from './types'
import { getCategoryConfig, type CategoryName } from './categories'
import { pickSpotifyImage } from './images'
import { pickRandom, randomSearchOffset, shuffle } from './random'

const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token'
const SPOTIFY_API = 'https://api.spotify.com/v1'

type TokenCache = { token: string; expiresAt: number }

let tokenCache: TokenCache | null = null

function getCredentials() {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET
  if (!clientId || !clientSecret) {
    throw new Error(
      'Faltan SPOTIFY_CLIENT_ID y SPOTIFY_CLIENT_SECRET en .env.local'
    )
  }
  return { clientId, clientSecret }
}

async function getAccessToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.expiresAt - 30_000) {
    return tokenCache.token
  }

  const { clientId, clientSecret } = getCredentials()
  const body = new URLSearchParams({ grant_type: 'client_credentials' })
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')

  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
    cache: 'no-store',
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Spotify token error: ${res.status} ${err}`)
  }

  const data = (await res.json()) as { access_token: string; expires_in: number }
  tokenCache = {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  }
  return data.access_token
}

async function spotifyFetch<T>(path: string, params?: Record<string, string>): Promise<T> {
  const token = await getAccessToken()
  const url = new URL(`${SPOTIFY_API}${path}`)
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  }

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  })

  if (!res.ok) {
    const err = await res.text()
    if (
      res.status === 403 &&
      err.toLowerCase().includes('premium subscription required')
    ) {
      throw new Error(
        'SPOTIFY_PREMIUM_REQUIRED: La cuenta de Spotify que creó la app en el Developer Dashboard debe tener Premium activo. Tras suscribirte, puede tardar unas horas en activarse el acceso a la API.'
      )
    }
    throw new Error(`Spotify API ${path}: ${res.status} ${err}`)
  }

  return res.json() as Promise<T>
}

function mapTrack(track: SpotifyTrack, matchPercent = 0): RecommendedTrack {
  const artist = track.artists[0]
  const images = track.album.images

  return {
    id: track.id,
    name: track.name,
    artist: artist?.name ?? 'Artista desconocido',
    artistId: artist?.id ?? '',
    album: track.album.name,
    thumbUrl: pickSpotifyImage(images, 64),
    coverUrl: pickSpotifyImage(images, 640),
    previewUrl: track.preview_url,
    popularity: track.popularity ?? 0,
    matchPercent,
    durationMs: track.duration_ms ?? 0,
    spotifyUrl: track.external_urls.spotify,
  }
}

/** Asigna % relativo según popularidad de Spotify dentro del lote. */
function mapTracksWithPopularity(tracks: SpotifyTrack[]): RecommendedTrack[] {
  const pops = tracks.map((t) => t.popularity ?? 0)
  const max = Math.max(...pops)
  const min = Math.min(...pops)
  const span = max - min

  return tracks.map((track, index) => {
    const pop = track.popularity ?? 0
    let matchPercent: number

    if (max > 0) {
      matchPercent =
        span > 0
          ? Math.round(60 + ((pop - min) / span) * 39)
          : Math.round(pop)
    } else {
      matchPercent = Math.max(70, 94 - index * 3)
    }

    return mapTrack(track, matchPercent)
  })
}

const POPULAR_SEARCH_QUERY = 'top hits 2025'

/** Top N canciones por popularidad (búsqueda global en Spotify). */
export async function getTopPopularTracks(limit = 3): Promise<RecommendedTrack[]> {
  const raw = await searchTracks(POPULAR_SEARCH_QUERY, 10)
  const sorted = [...raw].sort(
    (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)
  )
  return mapTracksWithPopularity(sorted).slice(0, limit)
}

const SEARCH_YEARS = ['1975', '1980', '1985', '1990', '1995', '2000', '2010', '2015', '2020'] as const

function buildRandomSearchQuery(
  config: ReturnType<typeof getCategoryConfig>,
  searchOverride?: string
): string {
  if (searchOverride?.trim()) {
    const base = searchOverride.trim()
    if (Math.random() < 0.6) {
      return `${base} year:${pickRandom(SEARCH_YEARS)}`
    }
    return base
  }
  return pickRandom(config.searchQueries)
}

async function searchTracks(
  query: string,
  limit = 10,
  offset = randomSearchOffset()
): Promise<SpotifyTrack[]> {
  const data = await spotifyFetch<{ tracks: { items: SpotifyTrack[] } }>('/search', {
    q: query,
    type: 'track',
    limit: String(limit),
    offset: String(offset),
    market: 'ES',
  })
  return data.tracks?.items ?? []
}

export async function getTracksForCategory(
  category: CategoryName,
  searchOverride?: string
): Promise<RecommendedTrack[]> {
  const config = getCategoryConfig(category)
  const searchQuery = buildRandomSearchQuery(config, searchOverride)

  const raw = await searchTracks(searchQuery)
  const unique = raw.filter((t) => t.name)
  const shuffled = shuffle(unique)

  return mapTracksWithPopularity(shuffled).slice(0, 10)
}

export async function getArtistProfile(artistId: string): Promise<{
  name: string
  genres: string[]
  imageUrl: string | null
  spotifyUrl: string
} | null> {
  if (!artistId) return null
  try {
    const artist = await spotifyFetch<SpotifyArtist>(`/artists/${artistId}`)
    return {
      name: artist.name,
      genres: artist.genres?.slice(0, 3) ?? [],
      imageUrl: pickSpotifyImage(artist.images, 128),
      spotifyUrl: artist.external_urls?.spotify ?? '',
    }
  } catch {
    return null
  }
}
