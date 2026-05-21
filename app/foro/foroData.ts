export type ForoReview = {
  id: string
  album: string
  artist: string
  rating: number
  review: string
  user: string
  displayName: string
  time: string
  score: number
  coverUrl: string
  gradient: string
  icon: string
}

export const FORO_TABS = [
  { key: 'populares', label: 'Populares', icon: '🔥' },
  { key: 'recientes', label: 'Recientes', icon: '🕐' },
  { key: 'topCritica', label: 'Top Crítica', icon: '⭐' },
] as const

export type ForoTabKey = (typeof FORO_TABS)[number]['key']

export const FORO_BY_TAB: Record<ForoTabKey, ForoReview[]> = {
  populares: [
    {
      id: 'pop-1',
      album: 'Endless Summer',
      artist: 'The Midnight',
      rating: 5,
      review:
        'Llevo tres semanas sin sacarlo del tocadiscos. La mezcla es limpísima y cada sinte tiene su espacio. Si te gusta conducir de noche con neón, este álbum es obligatorio.',
      user: 'neon_driver',
      displayName: 'Carlos M.',
      time: 'Hace 1h',
      score: 4.9,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e0266f27b0ef0b92099a1927721',
      gradient: 'linear-gradient(145deg, #1a0a3e 0%, #4c1d95 55%, #7c3aed 100%)',
      icon: '🌆',
    },
    {
      id: 'pop-2',
      album: 'Random Access Memories',
      artist: 'Daft Punk',
      rating: 5,
      review:
        'Volví a escucharlo completo y sigue sonando actual. "Get Lucky" es solo la puerta de entrada; el disco entero es una clase de producción. Mi hijo de 16 años ahora entiende por qué lloré en el cierre.',
      user: 'vinyl_dad_78',
      displayName: 'Roberto V.',
      time: 'Hace 3h',
      score: 4.8,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e029b9b36b0e22870b9f542d937',
      gradient: 'linear-gradient(145deg, #0f172a 0%, #1e3a5f 50%, #334155 100%)',
      icon: '🪩',
    },
    {
      id: 'pop-3',
      album: 'Currents',
      artist: 'Tame Impala',
      rating: 4,
      review:
        'No es el Tame más psicodélico, pero es el más accesible sin perder alma. "Let It Happen" cambió mi forma de entender el pop alternativo. Lo recomiendo para quien viene del indie rock.',
      user: 'sofia_vibe',
      displayName: 'Sofía L.',
      time: 'Hace 5h',
      score: 4.6,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e029e1cfc756886ac782e363d79',
      gradient: 'linear-gradient(145deg, #134e4a 0%, #0d9488 45%, #2dd4bf 100%)',
      icon: '🌊',
    },
    {
      id: 'pop-4',
      album: 'Discovery',
      artist: 'Daft Punk',
      rating: 5,
      review:
        'Cada track es un capítulo distinto. Crecí con este disco y hoy sigue siendo mi referencia cuando alguien pregunta qué es la música electrónica con corazón. Pure gold.',
      user: 'melodianoir',
      displayName: 'Andrés K.',
      time: 'Hace 8h',
      score: 5.0,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e021e81bff9807a9e629fce5ade',
      gradient: 'linear-gradient(145deg, #312e81 0%, #4338ca 50%, #6366f1 100%)',
      icon: '💿',
    },
  ],
  recientes: [
    {
      id: 'rec-1',
      album: 'Brat',
      artist: 'Charli XCX',
      rating: 4,
      review:
        'Acabo de subir mi reseña: crudo, directo y sin filtros. No todos los temas me convencen, pero el concepto del álbum como diario personal funciona demasiado bien. Party y vulnerabilidad en el mismo paquete.',
      user: 'charli_stan_01',
      displayName: 'María P.',
      time: 'Hace 20 min',
      score: 4.3,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02f88b43d15fd14e9525338b59',
      gradient: 'linear-gradient(145deg, #4a044e 0%, #a21caf 50%, #ec4899 100%)',
      icon: '✨',
    },
    {
      id: 'rec-2',
      album: 'The Dark Side of the Moon',
      artist: 'Pink Floyd',
      rating: 5,
      review:
        'Lo escuché de principio a fin con audífonos nuevos y fue otra experiencia. La transición entre "Us and Them" y "Any Colour You Like" me erizó la piel. Clásico que cada generación redescubre.',
      user: 'prog_head',
      displayName: 'Diego R.',
      time: 'Hace 45 min',
      score: 4.9,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02db216ca805faf5fe35df4ee6',
      gradient: 'linear-gradient(145deg, #0c0a09 0%, #292524 45%, #57534e 100%)',
      icon: '🌙',
    },
    {
      id: 'rec-3',
      album: 'Rumours',
      artist: 'Fleetwood Mac',
      rating: 4,
      review:
        'Mi mamá me pasó el CD y entendí por qué llora con "Dreams". Las voces de Stevie y Lindsey están en guerra y en armonía a la vez. Un drama sonoro que nunca envejece.',
      user: 'luna_acustica',
      displayName: 'Valentina G.',
      time: 'Hace 1h',
      score: 4.7,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02e52a59a28efa4773dd2bfe1b',
      gradient: 'linear-gradient(145deg, #422006 0%, #b45309 50%, #fbbf24 100%)',
      icon: '🎸',
    },
    {
      id: 'rec-4',
      album: 'Blonde',
      artist: 'Frank Ocean',
      rating: 5,
      review:
        'Publicado hace años y cada escucha sigue doliendo bonito. "Self Control" a las 2 a.m. debería venir con advertencia emocional. Gracias Frank por el álbum más honesto de la década.',
      user: 'midnight_feels',
      displayName: 'Javier T.',
      time: 'Hace 2h',
      score: 4.8,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02c5649add07ed3720be9d5526',
      gradient: 'linear-gradient(145deg, #1c1917 0%, #44403c 40%, #a8a29e 100%)',
      icon: '🌧️',
    },
  ],
  topCritica: [
    {
      id: 'crit-1',
      album: 'To Pimp a Butterfly',
      artist: 'Kendrick Lamar',
      rating: 5,
      review:
        'Desde crítica: no es solo un álbum de hip-hop, es un ensayo sonoro sobre la identidad negra en EE.UU. La instrumentación jazz y funk está al nivel de los grandes del siglo XX. Obra esencial.',
      user: 'critic_beat',
      displayName: 'Elena Morales',
      time: 'Editora',
      score: 5.0,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02cdb645498cd3d8a2db4d05e1',
      gradient: 'linear-gradient(145deg, #14532d 0%, #15803d 45%, #86efac 100%)',
      icon: '📰',
    },
    {
      id: 'crit-2',
      album: 'Kid A',
      artist: 'Radiohead',
      rating: 5,
      review:
        'Veinticinco años después sigue siendo el punto de quiebre del rock alternativo. La crítica lo ubicó como predicción del siglo XXI y, honestamente, no exageraron. Electrónica con alma humana.',
      user: 'radio_press',
      displayName: 'Tomás Herrera',
      time: 'Crítico senior',
      score: 4.9,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e026c7112082b63beefffe40151',
      gradient: 'linear-gradient(145deg, #0f0f0f 0%, #1e1b4b 50%, #3730a3 100%)',
      icon: '🎧',
    },
    {
      id: 'crit-3',
      album: 'Homogenic',
      artist: 'Björk',
      rating: 5,
      review:
        'Björk une cuerdas islandesas con beats electrónicos sin que nada suene forzado. "Jóga" es una montaña en forma de canción. En ShowMI lo ponemos en el podio de álbumes que redefinen un género.',
      user: 'nordic_sound',
      displayName: 'Ingrid Falk',
      time: 'Reseña destacada',
      score: 4.8,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02bf6b30f88589aa7de0e528ba',
      gradient: 'linear-gradient(145deg, #0c4a6e 0%, #0369a1 50%, #bae6fd 100%)',
      icon: '❄️',
    },
    {
      id: 'crit-4',
      album: 'Loveless',
      artist: 'My Bloody Valentine',
      rating: 4,
      review:
        'El muro de sonido no es gimmick: es emoción comprimida. Requiere buenos auriculares y paciencia, pero quien entra sale transformado. Referencia obligatoria del shoegaze y del noise pop.',
      user: 'shoegaze_lab',
      displayName: 'Pablo Núñez',
      time: 'Análisis largo',
      score: 4.7,
      coverUrl: 'https://i.scdn.co/image/ab67616d00001e02db8e38addb58131f77b48377',
      gradient: 'linear-gradient(145deg, #4c0519 0%, #9f1239 50%, #fda4af 100%)',
      icon: '🌸',
    },
  ],
}

export type ForoReviewDetail = ForoReview & {
  section: ForoTabKey
  sectionLabel: string
  genre: string
  label: string
  year: string
  duration: string
  authorRole: string
  reviewExtra?: string
}

const FORO_META: Record<
  string,
  Omit<ForoReviewDetail, keyof ForoReview | 'sectionLabel'>
> = {
  'pop-1': {
    section: 'populares',
    genre: 'Synthwave / Dreamwave',
    label: 'Counter Records',
    year: '2016',
    duration: '52 min',
    authorRole: 'Miembro verificado',
    reviewExtra:
      'Recomendado para noches de ciudad y playlists retro-futuristas. Uno de los discos más votados esta semana en ShowMI.',
  },
  'pop-2': {
    section: 'populares',
    genre: 'Disco / Electronic',
    label: 'Columbia Records',
    year: '2013',
    duration: '74 min',
    authorRole: 'Coleccionista',
    reviewExtra:
      'La comunidad lo ubica en el top 3 de álbumes para introducir electrónica a oyentes nuevos.',
  },
  'pop-3': {
    section: 'populares',
    genre: 'Psychedelic Pop',
    label: 'Modular Recordings',
    year: '2015',
    duration: '51 min',
    authorRole: 'Miembro verificado',
    reviewExtra:
      'Ideal si vienes de rock indie y quieres dar el salto a producciones más densas y emotivas.',
  },
  'pop-4': {
    section: 'populares',
    genre: 'French House',
    label: 'Virgin Records',
    year: '2001',
    duration: '61 min',
    authorRole: 'DJ y reseñador',
    reviewExtra:
      'Clásico absoluto del foro: aparece en casi todas las listas de “álbumes que cambiaron vidas”.',
  },
  'rec-1': {
    section: 'recientes',
    genre: 'Hyperpop / Avant-pop',
    label: 'Atlantic Records',
    year: '2024',
    duration: '42 min',
    authorRole: 'Reseña reciente',
    reviewExtra:
      'Publicado hace minutos en la sección Recientes. Genera debate entre quienes lo aman y quienes lo encuentran caótico.',
  },
  'rec-2': {
    section: 'recientes',
    genre: 'Progressive Rock',
    label: 'Harvest Records',
    year: '1973',
    duration: '43 min',
    authorRole: 'Audiófilo',
    reviewExtra:
      'Reescucha obligatoria con buenos auriculares. La comunidad lo marcó como “experiencia inmersiva”.',
  },
  'rec-3': {
    section: 'recientes',
    genre: 'Soft Rock / Pop Rock',
    label: 'Warner Bros.',
    year: '1977',
    duration: '39 min',
    authorRole: 'Nueva en el foro',
    reviewExtra:
      'Reseña emotiva que conectó con usuarios que descubren Fleetwood Mac por primera vez.',
  },
  'rec-4': {
    section: 'recientes',
    genre: 'R&B / Art Pop',
    label: 'Boys Don\'t Cry',
    year: '2016',
    duration: '60 min',
    authorRole: 'Oyente frecuente',
    reviewExtra:
      'Uno de los álbumes más comentados en las últimas horas por su carga emocional y letras directas.',
  },
  'crit-1': {
    section: 'topCritica',
    genre: 'Hip-Hop / Jazz Rap',
    label: 'Top Dawg Entertainment',
    year: '2015',
    duration: '79 min',
    authorRole: 'Crítica editorial',
    reviewExtra:
      'Selección del comité de ShowMI: obra imprescindible por densidad temática y arreglos en vivo.',
  },
  'crit-2': {
    section: 'topCritica',
    genre: 'Art Rock / Electronic',
    label: 'Parlophone',
    year: '2000',
    duration: '49 min',
    authorRole: 'Crítico senior',
    reviewExtra:
      'Análisis largo publicado en Top Crítica: define el cambio de paradigma del rock a inicios de los 2000.',
  },
  'crit-3': {
    section: 'topCritica',
    genre: 'Art Pop / Electronic',
    label: 'One Little Independent',
    year: '1997',
    duration: '51 min',
    authorRole: 'Reseña destacada',
    reviewExtra:
      'Destacado por la redacción por su fusión de orquestación y beats sin perder identidad islandesa.',
  },
  'crit-4': {
    section: 'topCritica',
    genre: 'Shoegaze / Noise Pop',
    label: 'Creation Records',
    year: '1991',
    duration: '49 min',
    authorRole: 'Análisis largo',
    reviewExtra:
      'Referencia del shoegaze en ShowMI: se recomienda escuchar completo y con volumen moderado-alto.',
  },
}

export function getAllForoReviews(): ForoReview[] {
  return (Object.keys(FORO_BY_TAB) as ForoTabKey[]).flatMap(
    (key) => FORO_BY_TAB[key]
  )
}

/** Álbumes destacados del foro (sección Populares) para la home. */
export function getFeaturedForoAlbums(): ForoReview[] {
  return FORO_BY_TAB.populares
}

export function getSectionLabel(section: ForoTabKey): string {
  return FORO_TABS.find((t) => t.key === section)?.label ?? section
}

export function getForoReviewById(id: string): ForoReviewDetail | undefined {
  const review = getAllForoReviews().find((r) => r.id === id)
  if (!review) return undefined

  const meta = FORO_META[id]
  if (!meta) return undefined

  return {
    ...review,
    ...meta,
    sectionLabel: getSectionLabel(meta.section),
  }
}
