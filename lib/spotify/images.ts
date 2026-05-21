import type { SpotifyImage } from './types'

/**
 * Elige la URL de imagen más adecuada según el ancho necesario.
 * Spotify devuelve varias resoluciones (ej. 640, 300, 64 px).
 */
export function pickSpotifyImage(
  images: SpotifyImage[] | undefined,
  targetWidth: number
): string | null {
  if (!images?.length) return null

  const sorted = [...images].sort((a, b) => a.width - b.width)
  const fit = sorted.find((img) => img.width >= targetWidth)
  return (fit ?? sorted[sorted.length - 1]).url
}
