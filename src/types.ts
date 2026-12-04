export type Track = {
  id: string
  title: string
  mood: string
  bpm: number
  /** Archivo en public/ o URL. Si falta, la cabina usa un pulso al tempo. */
  src?: string
}

export type PlatformLink = {
  name: string
  href: string
  note: string
}

export type Gig = {
  id: string
  day: string
  month: string
  city: string
  venue: string
  title: string
  status: 'confirmado' | 'por confirmar'
}

export type GalleryFrame = {
  id: string
  kicker: string
  title: string
  tone: 'lime' | 'magenta' | 'ice' | 'amber'
}

export type SocialLink = {
  name: string
  href: string
  detail: string
  external?: boolean
}

export type NavItem = {
  href: string
  label: string
}

export type ContactInfo = {
  email: string
  /** Número con código de país, solo dígitos. Vacío oculta WhatsApp. */
  whatsapp: string
}
