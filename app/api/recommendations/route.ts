import { NextResponse } from 'next/server'
import { CATEGORIES, getCategoryConfig, isCategoryName } from '@/lib/spotify/categories'
import { getArtistProfile, getTracksForCategory } from '@/lib/spotify/client'
import type { RecommendationsResponse } from '@/lib/spotify/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const rawCategory = searchParams.get('category') ?? CATEGORIES[0]
  const category = isCategoryName(rawCategory) ? rawCategory : CATEGORIES[0]
  const q = searchParams.get('q') ?? undefined

  try {
    const tracks = await getTracksForCategory(category, q ?? undefined)
    const featured = tracks[0] ?? null
    const artist = featured
      ? await getArtistProfile(featured.artistId)
      : null

    const searchQuery = q?.trim() || null
    const displayLabel = searchQuery ?? category

    const body: RecommendationsResponse & {
      genreLabel: string
      displayLabel: string
      searchQuery: string | null
      artist: typeof artist
    } = {
      category,
      tracks,
      featured,
      genreLabel: getCategoryConfig(category).genreLabel,
      displayLabel,
      searchQuery,
      artist,
    }

    return NextResponse.json(body, {
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch (error) {
    let message = error instanceof Error ? error.message : 'Error desconocido'
    if (message.includes('Invalid limit')) {
      message =
        'Error de configuración de Spotify (limit). Reinicia el servidor de desarrollo (npm run dev).'
    }
    const status = message.includes('SPOTIFY_CLIENT') ||
      message.includes('SPOTIFY_PREMIUM_REQUIRED')
      ? 503
      : 500
    return NextResponse.json({ error: message, category }, { status })
  }
}
