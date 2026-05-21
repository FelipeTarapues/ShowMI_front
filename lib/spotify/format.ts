export function formatDuration(ms: number): string {
  if (!ms || ms < 0) return '—'
  const min = Math.floor(ms / 60_000)
  const sec = Math.floor((ms % 60_000) / 1000)
  return `${min}:${sec.toString().padStart(2, '0')}`
}

export function capitalizeLabel(text: string): string {
  const trimmed = text.trim()
  if (!trimmed) return trimmed
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

/** Convierte popularidad Spotify (0–100) o match % a estrellas 1–5. */
export function scoreToStars(popularity: number, matchPercent: number): number {
  const score = popularity > 0 ? popularity : matchPercent
  return Math.max(1, Math.min(5, Math.round((score / 100) * 5)))
}
