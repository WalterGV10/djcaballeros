import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Locale = 'es' | 'en'

export type Copy = {
  skip: string
  menu: string
  close: string
  navLabel: string
  langLabel: string
  bookingCta: string
  nav: Record<string, string>
  lede: string
  musicKicker: string
  musicTitle: string
  playing: string
  inBooth: string
  pause: string
  listenPulse: string
  fileNote: string
  pulseNote: (bpm: number) => string
  newTab: string
  tracks: Record<string, { title: string; mood: string }>
  platforms: Record<string, string>
  eventsKicker: string
  eventsTitle: string
  agendaOpen: string
  proposeDate: string
  status: Record<string, string>
  bioKicker: string
  bioTitle: string
  bio: [string, string, string]
  galleryKicker: string
  galleryTitle: string
  alts: Record<string, string>
  socialKicker: string
  socialTitle: string
  socials: Record<string, string>
  bookingTitle: string
  name: string
  eventDate: string
  city: string
  message: string
  writeTo: (email: string) => string
  formHint: string
  directMail: string
  whatsappOff: string
  mailName: string
  mailDate: string
  mailCity: string
  toDefine: string
  whatsappText: string
  footerNav: string
  veilLabel: string
  description: string
}

const es: Copy = {
  skip: 'Saltar al contenido',
  menu: 'Menú',
  close: 'Cerrar',
  navLabel: 'Secciones',
  langLabel: 'Ver el sitio en inglés',
  bookingCta: 'Booking',
  nav: {
    '#musica': 'Música',
    '#eventos': 'Eventos',
    '#bio': 'Bio',
    '#galeria': 'Galería',
    '#redes': 'Redes',
    '#booking': 'Booking',
  },
  lede: 'Sets inmersivos, bajos que se sienten en el pecho y un diálogo entre la precisión europea y la energía latinoamericana.',
  musicKicker: 'Música',
  musicTitle: 'Un viaje de atmósfera a euforia.',
  playing: 'Sonando',
  inBooth: 'En cabina',
  pause: 'Pausar pulso',
  listenPulse: 'Escuchar pulso',
  fileNote: 'Reproducción del archivo del set.',
  pulseNote: (bpm) =>
    `Pulso de cabina a ${bpm} bpm. Cuando haya un mp3, agrégalo en src del tema y este botón lo reproduce.`,
  newTab: ' (se abre en una pestaña nueva)',
  tracks: {
    atm: { title: 'Apertura densa', mood: 'Atmósfera' },
    groove: { title: 'Diálogo Europa / Latam', mood: 'Groove' },
    sub: { title: 'Subgrave en el pecho', mood: 'Bajo' },
    peak: { title: 'Clímax de pista', mood: 'Pico' },
  },
  platforms: {
    Spotify: 'Búsqueda del artista',
    SoundCloud: 'Sets y demos',
    YouTube: 'Visuales y sesiones',
  },
  eventsKicker: 'Eventos',
  eventsTitle: 'Próxima pista.',
  agendaOpen: 'Agenda abierta. No hay fechas publicadas todavía.',
  proposeDate: 'Proponer una fecha',
  status: { confirmado: 'confirmado', 'por confirmar': 'por confirmar' },
  bioKicker: 'Biografía',
  bioTitle: 'La noche que lo cambió.',
  bio: [
    'A los 19 años, en el club Secret Garden de Guatemala, Josué Caballeros entendió la electrónica como comunidad. No estaba en la cabina: estaba en la pista, y la energía se volvió eléctrica.',
    'Desde entonces construye sets con narrativa: atmósferas densas, tensión y un clímax eufórico. El subgrave es el puente entre la cabina y el cuerpo. Influencias que reinterpreta: Boris Brejcha, Len Faki y Sam Paganini.',
    'Se formó en autogestión, con equipo propio y sets coherentes, lejos de armar la noche solo con hits. Antes de salir, medita y visualiza la pista.',
  ],
  galleryKicker: 'Galería',
  galleryTitle: 'Luz, cuerpo, cabina.',
  alts: {
    stage: 'Josué Caballeros en cabina frente a una pista llena',
    shutters: 'Retrato con chamarra de cuero frente a una cortina metálica',
    night: 'Josué Caballeros de noche en la calle, mirando el reloj',
    mural: 'Retrato de cuerpo entero frente a un mural',
    table: 'Retrato apoyado en una mesa roja, con lentes de sol',
    glasses: 'Ajuste de lentes frente a un muro con graffiti',
    lean: 'Pose recargada en un muro pintado',
    smile: 'Sonrisa frente al mismo muro de graffiti',
    brick: 'Retrato ajustando los lentes frente a un muro de ladrillo',
    booth: 'Cabina con CDJ Pioneer y la pista al frente',
    steps: 'Josué Caballeros sentado en unas escaleras de noche',
    'walk-a': 'Retrato de noche en la ciudad',
    'walk-b': 'Retrato de cuerpo entero en exterior',
    'walk-c': 'Retrato urbano de Josué Caballeros',
  },
  socialKicker: 'Redes',
  socialTitle: 'Seguir la noche.',
  socials: {
    Instagram: 'Handle en preparación',
    TikTok: 'Handle en preparación',
    Facebook: 'Página en preparación',
    YouTube: 'Sesiones',
  },
  bookingTitle: 'Cierra la fecha.',
  name: 'Nombre',
  eventDate: 'Fecha del evento',
  city: 'Ciudad',
  message: 'Mensaje',
  writeTo: (email) => `Escribir a ${email}`,
  formHint: 'El formulario abre tu correo con el mensaje listo.',
  directMail: 'Correo directo:',
  whatsappOff: 'WhatsApp se activa al poner el número en los datos de contacto.',
  mailName: 'Nombre',
  mailDate: 'Fecha',
  mailCity: 'Ciudad',
  toDefine: 'por definir',
  whatsappText: 'Hola, quiero consultar una fecha para DJ Josué Caballeros.',
  footerNav: 'Secciones',
  veilLabel: 'Cierre',
  description: 'DJ Josué Caballeros, electrónica desde Guatemala. Sets inmersivos y bajos profundos. Booking abierto.',
}

const en: Copy = {
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  navLabel: 'Sections',
  langLabel: 'Ver el sitio en español',
  bookingCta: 'Booking',
  nav: {
    '#musica': 'Music',
    '#eventos': 'Events',
    '#bio': 'Bio',
    '#galeria': 'Gallery',
    '#redes': 'Social',
    '#booking': 'Booking',
  },
  lede: 'Immersive sets, bass you feel in your chest, and a dialogue between European precision and Latin American energy.',
  musicKicker: 'Music',
  musicTitle: 'A trip from atmosphere to euphoria.',
  playing: 'Playing',
  inBooth: 'In the booth',
  pause: 'Pause pulse',
  listenPulse: 'Hear the pulse',
  fileNote: 'Playing the set file.',
  pulseNote: (bpm) => `Booth pulse at ${bpm} bpm. Add an mp3 in the track src and this button plays it.`,
  newTab: ' (opens in a new tab)',
  tracks: {
    atm: { title: 'Dense opening', mood: 'Atmosphere' },
    groove: { title: 'Europe / Latam dialogue', mood: 'Groove' },
    sub: { title: 'Sub bass in the chest', mood: 'Bass' },
    peak: { title: 'Floor climax', mood: 'Peak' },
  },
  platforms: {
    Spotify: 'Artist search',
    SoundCloud: 'Sets and demos',
    YouTube: 'Visuals and sessions',
  },
  eventsKicker: 'Events',
  eventsTitle: 'Next floor.',
  agendaOpen: 'Dates open. Nothing is published yet.',
  proposeDate: 'Propose a date',
  status: { confirmado: 'confirmed', 'por confirmar': 'to be confirmed' },
  bioKicker: 'Biography',
  bioTitle: 'The night that changed it.',
  bio: [
    'At 19, at Secret Garden club in Guatemala, Josué Caballeros understood electronic music as community. He was not in the booth: he was on the floor, and the energy turned electric.',
    'Since then he builds sets as a narrative: dense atmospheres, tension, and a euphoric peak. Sub bass is the bridge between the booth and the body. Influences he reworks: Boris Brejcha, Len Faki, and Sam Paganini.',
    'He trained through self-management, with his own gear and coherent sets, far from building a night only out of hits. Before he goes on, he meditates and visualizes the floor.',
  ],
  galleryKicker: 'Gallery',
  galleryTitle: 'Light, body, booth.',
  alts: {
    stage: 'Josué Caballeros in the booth in front of a full floor',
    shutters: 'Portrait in a leather jacket in front of a metal shutter',
    night: 'Josué Caballeros on the street at night, checking his watch',
    mural: 'Full-length portrait in front of a mural',
    table: 'Portrait leaning on a red table, wearing sunglasses',
    glasses: 'Adjusting his glasses in front of a graffiti wall',
    lean: 'Leaning against a painted wall',
    smile: 'Smile in front of the same graffiti wall',
    brick: 'Portrait adjusting his glasses in front of a brick wall',
    booth: 'Booth with Pioneer CDJs and the floor in front',
    steps: 'Josué Caballeros sitting on stairs at night',
    'walk-a': 'Night portrait in the city',
    'walk-b': 'Full-length outdoor portrait',
    'walk-c': 'Urban portrait of Josué Caballeros',
  },
  socialKicker: 'Social',
  socialTitle: 'Follow the night.',
  socials: {
    Instagram: 'Handle in progress',
    TikTok: 'Handle in progress',
    Facebook: 'Page in progress',
    YouTube: 'Sessions',
  },
  bookingTitle: 'Lock the date.',
  name: 'Name',
  eventDate: 'Event date',
  city: 'City',
  message: 'Message',
  writeTo: (email) => `Write to ${email}`,
  formHint: 'The form opens your email with the message ready.',
  directMail: 'Direct email:',
  whatsappOff: 'WhatsApp turns on when a number is set in the contact details.',
  mailName: 'Name',
  mailDate: 'Date',
  mailCity: 'City',
  toDefine: 'to be confirmed',
  whatsappText: 'Hi, I want to ask about a date for DJ Josué Caballeros.',
  footerNav: 'Sections',
  veilLabel: 'Close',
  description: 'DJ Josué Caballeros, electronic music from Guatemala. Immersive sets and deep bass. Booking open.',
}

const dictionaries = { es, en }

type LocaleContextValue = {
  locale: Locale
  t: Copy
  toggle: () => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function readLocale(): Locale {
  const stored = localStorage.getItem('locale')
  return stored === 'en' ? 'en' : 'es'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.querySelector('meta[name="description"]')?.setAttribute('content', dictionaries[locale].description)
    localStorage.setItem('locale', locale)
  }, [locale])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      toggle: () => setLocale((current) => (current === 'es' ? 'en' : 'es')),
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale debe usarse dentro de LocaleProvider')
  return value
}
