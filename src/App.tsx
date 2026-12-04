import { Booking } from './components/Booking'
import MaskedHeading from './components/MaskedHeading'
import { EventList } from './components/EventList'
import { HeroOrbit } from './components/HeroOrbit'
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
              <HeroOrbit />
              <MaskedHeading
                text="Josué Caballeros"
                tag="h1"
                mediaType="video"
                src="/masked-heading.mp4"
                reveal="scale"
                trigger="view"
                spotlight
                spotlightRadius={640}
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
      <footer>
        <p className="footer-mark">JC</p>
        <div>
          <p>DJ Josué Caballeros · Guatemala</p>
          <p>
            Booking: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </footer>
    </>
  )
}
