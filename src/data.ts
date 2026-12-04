import type {
  ContactInfo,
  GalleryFrame,
  Gig,
  NavItem,
  PlatformLink,
  SocialLink,
  Track,
} from './types'

export const contact: ContactInfo = {
  email: 'booking@djcaballeros.com',
  whatsapp: '',
}

export const navItems: NavItem[] = [
  { href: '#musica', label: 'Música' },
  { href: '#eventos', label: 'Eventos' },
  { href: '#bio', label: 'Bio' },
  { href: '#galeria', label: 'Galería' },
  { href: '#redes', label: 'Redes' },
  { href: '#booking', label: 'Booking' },
]

export const tracks: Track[] = [
  { id: 'atm', title: 'Apertura densa', mood: 'Atmósfera', bpm: 122 },
  { id: 'groove', title: 'Diálogo Europa / Latam', mood: 'Groove', bpm: 128 },
  { id: 'sub', title: 'Subgrave en el pecho', mood: 'Bajo', bpm: 130 },
  { id: 'peak', title: 'Clímax de pista', mood: 'Pico', bpm: 134 },
]

export const platforms: PlatformLink[] = [
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/search/Josu%C3%A9%20Caballeros',
    note: 'Búsqueda del artista',
  },
  {
    name: 'SoundCloud',
    href: 'https://soundcloud.com/search?q=Josue%20Caballeros',
    note: 'Sets y demos',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=DJ+Josu%C3%A9+Caballeros',
    note: 'Visuales y sesiones',
  },
]

/** Fechas reales. Vacío muestra “agenda abierta” y el llamado a booking. */
export const gigs: Gig[] = []

export const frames: GalleryFrame[] = [
  { id: 'g1', kicker: '19 años', title: 'Secret Garden', tone: 'magenta' },
  { id: 'g2', kicker: 'Cuerpo', title: 'Subgrave', tone: 'lime' },
  { id: 'g3', kicker: 'Dos mundos', title: 'Europa × Latam', tone: 'ice' },
  { id: 'g4', kicker: 'Antes del set', title: 'Ritual', tone: 'amber' },
  { id: 'g5', kicker: 'Cabina', title: 'Narrativa', tone: 'magenta' },
  { id: 'g6', kicker: 'Pista', title: 'Conexión', tone: 'lime' },
]

export const socials: SocialLink[] = [
  { name: 'Instagram', href: '#booking', detail: 'Handle en preparación' },
  { name: 'TikTok', href: '#booking', detail: 'Handle en preparación' },
  { name: 'Facebook', href: '#booking', detail: 'Página en preparación' },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=DJ+Josu%C3%A9+Caballeros',
    detail: 'Sesiones',
    external: true,
  },
]
