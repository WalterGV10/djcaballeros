import type {
  ContactInfo,
  GalleryFrame,
  Gig,
  HostedSet,
  PlatformLink,
  SocialLink,
  Track,
} from './types'

export const contact: ContactInfo = {
  email: 'booking@djcaballeros.com',
  whatsapp: '',
}

export const navItems = [
  '#musica',
  '#sets',
  '#cabina',
  '#eventos',
  '#bio',
  '#galeria',
  '#redes',
  '#booking',
] as const

export const tracks: Track[] = [
  { id: 'atm', bpm: 122 },
  { id: 'groove', bpm: 128 },
  { id: 'sub', bpm: 130 },
  { id: 'peak', bpm: 134 },
]

export const platforms: PlatformLink[] = [
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/search/Josu%C3%A9%20Caballeros',
  },
  {
    name: 'SoundCloud',
    href: '#soundcloud',
  },
  {
    name: 'YouTube',
    href: '#youtube',
  },
]

/**
 * Sets para reproducir en la página.
 * SoundCloud: https://soundcloud.com/artista/nombre-del-set
 * YouTube: https://www.youtube.com/watch?v=… o https://youtu.be/…
 * Una URL vacía no se muestra.
 */
export const soundcloudSets: HostedSet[] = []

export const youtubeSets: HostedSet[] = []

/** Fechas reales. Vacío muestra “agenda abierta” y el llamado a booking. */
export const gigs: Gig[] = []

export const frames: GalleryFrame[] = [
  { id: 'stage', src: '/DSC00572.webp', alt: 'Josué Caballeros en cabina frente a una pista llena', wide: true },
  { id: 'shutters', src: '/DSC06544.webp', alt: 'Retrato con chamarra de cuero frente a una cortina metálica' },
  { id: 'night', src: '/DSC06618.webp', alt: 'Josué Caballeros de noche en la calle, mirando el reloj' },
  { id: 'mural', src: '/DSC06677.webp', alt: 'Retrato de cuerpo entero frente a un mural' },
  { id: 'table', src: '/DSC06705.webp', alt: 'Retrato apoyado en una mesa roja, con lentes de sol' },
  { id: 'glasses', src: '/DSC06761.webp', alt: 'Ajuste de lentes frente a un muro con graffiti' },
  { id: 'lean', src: '/DSC06766.webp', alt: 'Pose recargada en un muro pintado' },
  { id: 'smile', src: '/DSC06767.webp', alt: 'Sonrisa frente al mismo muro de graffiti' },
  { id: 'brick', src: '/DSC06824.webp', alt: 'Retrato ajustando los lentes frente a un muro de ladrillo' },
  { id: 'steps', src: '/DSC06890.webp', alt: 'Josué Caballeros sentado en unas escaleras de noche' },
  { id: 'walk-a', src: '/DSC06774.webp', alt: 'Retrato de noche en la ciudad' },
  { id: 'walk-b', src: '/DSC06867.webp', alt: 'Retrato de cuerpo entero en exterior' },
  { id: 'walk-c', src: '/DSC06887.webp', alt: 'Retrato urbano de Josué Caballeros' },
  { id: 'booth', src: '/DSC_3289.webp', alt: 'Cabina con CDJ Pioneer y la pista al frente', wide: true },
]

export const socials: SocialLink[] = [
  { name: 'Instagram', href: '#booking' },
  { name: 'TikTok', href: '#booking' },
  { name: 'Facebook', href: '#booking' },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=DJ+Josu%C3%A9+Caballeros',
    external: true,
  },
]
