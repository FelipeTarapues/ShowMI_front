export const CATEGORIES = [
  'Synthwave',
  'City Pop',
  'Post-Punk',
  'Jazz Fusion',
  'Disco',
  'New Wave',
] as const

export type CategoryName = (typeof CATEGORIES)[number]

export type CategoryConfig = {
  label: CategoryName
  seedGenres: string[]
  /** Variantes de búsqueda; se elige una al azar en cada carga */
  searchQueries: string[]
  genreLabel: string
}

export const CATEGORY_CONFIG: Record<CategoryName, CategoryConfig> = {
  Synthwave: {
    label: 'Synthwave',
    seedGenres: ['synth-pop', 'electronic'],
    searchQueries: [
      'synthwave 80s',
      'retrowave',
      'dreamwave',
      'midnight runner synth',
      'neon nights synthwave',
    ],
    genreLabel: 'Synthwave / Dreamwave',
  },
  'City Pop': {
    label: 'City Pop',
    seedGenres: ['j-pop', 'pop'],
    searchQueries: [
      'city pop japan',
      'city pop 80s',
      'tatsuro yamashita',
      'mariya takeuchi',
      'japanese aor',
    ],
    genreLabel: 'City Pop / AOR',
  },
  'Post-Punk': {
    label: 'Post-Punk',
    seedGenres: ['punk-rock', 'goth'],
    searchQueries: [
      'post punk 80s',
      'gothic rock',
      'joy division',
      'the cure 80s',
      'dark wave',
    ],
    genreLabel: 'Post-Punk / Gothic',
  },
  'Jazz Fusion': {
    label: 'Jazz Fusion',
    seedGenres: ['jazz', 'soul'],
    searchQueries: [
      'jazz fusion',
      'weather report jazz',
      'herbie hancock fusion',
      'pat metheny',
      'jazz funk',
    ],
    genreLabel: 'Jazz Fusion',
  },
  Disco: {
    label: 'Disco',
    seedGenres: ['disco', 'funk'],
    searchQueries: [
      'disco 70s',
      'funk disco',
      'bee gees disco',
      'donna summer',
      'studio 54 disco',
    ],
    genreLabel: 'Disco / Funk',
  },
  'New Wave': {
    label: 'New Wave',
    seedGenres: ['power-pop', 'synth-pop'],
    searchQueries: [
      'new wave 80s',
      'depeche mode',
      'talking heads',
      'duran duran',
      'synth pop 80s',
    ],
    genreLabel: 'New Wave / Synth',
  },
}

export function isCategoryName(value: string): value is CategoryName {
  return (CATEGORIES as readonly string[]).includes(value)
}

export function getCategoryConfig(category: string): CategoryConfig {
  if (isCategoryName(category)) return CATEGORY_CONFIG[category]
  return CATEGORY_CONFIG.Synthwave
}
