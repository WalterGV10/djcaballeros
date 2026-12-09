export type Track = {
  id: string
  bpm: number
  /** Archivo en public/ o URL. Si falta, la cabina usa un pulso al tempo. */
  src?: string
}

export type PlatformLink = {
  name: string
  href: string
}

/** Set publicado. `url` es el enlace público de SoundCloud o YouTube. */
export type HostedSet = {
  id: string
  url: string
  title?: string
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
  src: string
  alt: string
  wide?: boolean
}

export type SocialLink = {
  name: string
  href: string
  external?: boolean
}

export type ContactInfo = {
  email: string
  /** Número con código de país, solo dígitos. Vacío oculta WhatsApp. */
  whatsapp: string
}
