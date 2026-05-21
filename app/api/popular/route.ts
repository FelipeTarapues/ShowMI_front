import { NextResponse } from 'next/server'
import { getTopPopularTracks } from '@/lib/spotify/client'

export async function GET() {
  try {
    const tracks = await getTopPopularTracks(3)
    return NextResponse.json({ tracks })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido'
    const status =
      message.includes('SPOTIFY_CLIENT') ||
      message.includes('SPOTIFY_PREMIUM_REQUIRED')
        ? 503
        : 500
    return NextResponse.json({ error: message, tracks: [] }, { status })
  }
}
