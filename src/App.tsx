import { Booking } from './components/Booking'
import MaskedHeading from './components/MaskedHeading'
import { EventList } from './components/EventList'
import CrystalizedBall from './components/CrystalizedBall'
import DitherVeil from './components/DitherVeil'
import SlicedWaves from './components/SlicedWaves'
import { Gallery } from './components/Gallery'
import { MusicDeck } from './components/MusicDeck'
import { SiteHeader } from './components/SiteHeader'
import { SocialBar } from './components/SocialBar'
import { contact, frames, gigs, navItems, platforms, socials, tracks } from './data'

export default function App() {
  return (
    <>
      <a className="skip" href="#inicio">
        Saltar al contenido
      </a>
      <SiteHeader items={navItems} />
      <main>
        <section id="inicio" className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy">
            <p className="kicker">Guatemala · electrónica</p>
            <div className="name-stage">
              <div className="crystal-stage">
                <CrystalizedBall preset="solar" color="#ffe500" />
              </div>
              <MaskedHeading
                text="Josué Caballeros"
                tag="h1"
                mediaType="video"
                src="/masked-heading.mp4"
                reveal="scale"
                trigger="view"
                align="left"
                weight={700}
                tracking={-0.03}
                lineHeight={1.06}
                textScale={0.115}
                fillScale={1.25}
                parallax={26}
                drift={18}
              />
            </div>
            <p className="lede">
              Sets inmersivos, bajos que se sienten en el pecho y un diálogo entre
              la precisión europea y la energía latinoamericana.
            </p>
            <div className="hero-actions">
              <a className="book" href="#musica">
                Escuchar el mapa
              </a>
              <a className="ghost" href="#booking">
                Reservar fecha
              </a>
            </div>
          </div>
          <p className="hero-meta">Ciudad de Guatemala · 122–134 bpm · subgrave</p>
        </section>
        <MusicDeck tracks={tracks} platforms={platforms} />
        <EventList gigs={gigs} />
        <section id="bio" className="panel bio">
          <div className="section-head">
            <p className="kicker">Biografía</p>
            <h2>La noche que lo cambió.</h2>
          </div>
          <div className="bio-grid">
            <p>
              A los 19 años, en el club Secret Garden de Guatemala, Josué
              Caballeros entendió la electrónica como comunidad. No estaba en la
              cabina: estaba en la pista, y la energía se volvió eléctrica.
            </p>
            <p>
              Desde entonces construye sets con narrativa: atmósferas densas,
              tensión y un clímax eufórico. El subgrave es el puente entre la
              cabina y el cuerpo. Influencias que reinterpreta: Boris Brejcha,
              Len Faki y Sam Paganini.
            </p>
            <p>
              Se formó en autogestión, con equipo propio y sets coherentes, lejos
              de armar la noche solo con hits. Antes de salir, medita y visualiza
              la pista.
            </p>
          </div>
        </section>
        <Gallery frames={frames} />
        <SocialBar links={socials} />
        <Booking contact={contact} />
      </main>
      <section className="veil-close" aria-label="Cierre">
        <DitherVeil
          src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
          pattern="floyd"
          pixelSize={2}
          inkColor="#120f17"
          paperColor="#f4f1ea"
          revealRadius={200}
          softness={0.6}
          linger={1}
          fit="contain"
          rimColor="#a78bfa"
          palette="duotone"
          levels={2}
          contrast={1.15}
          brightness={0}
          rim={0}
          reverse={false}
          wander={false}
          clickBurst
        />
      </section>
      <footer>
        <div className="footer-waves" aria-hidden="true">
          <SlicedWaves
            color1="#ffd9a8"
            color2="#ff5fa2"
            color3="#5b8cff"
            ribbons={3}
            spacing={28}
            perspective={0.45}
            blur={0.6}
            glow={1}
            position={0.78}
            mouseInteraction
            barWidth={0.5}
            ribbonHeight={0.26}
            spread={0.1}
            amplitude={0.1}
            frequency={1}
            curve={0.5}
            slices={0}
            speed={1}
            brightness={1.25}
            rotation={0}
            grain={0.08}
            fade={0}
            opacity={1}
            intro
            lightMode={false}
          />
        </div>
        <div className="footer-brand">
          <span className="footer-mark">
            <img src="/logo-blanco.jpg" alt="" />
          </span>
          <div>
            <p>DJ Josué Caballeros</p>
          </div>
        </div>
        <nav aria-label="Pie de página">
          <p className="footer-label">Secciones</p>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="footer-label">Booking</p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <ul>
            {socials.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-legal">© 2026 Josué Caballeros · Guatemala</p>
      </footer>
    </>
  )
}
