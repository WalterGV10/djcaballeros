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
  { href: '#cabina', label: 'Cabina' },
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
