import { useEffect } from 'react'
import { Booking } from './components/Booking'
import MaskedHeading from './components/MaskedHeading'
import { EventList } from './components/EventList'
import CrystalizedBall from './components/CrystalizedBall'
import DitherVeil from './components/DitherVeil'
import { DjMixer } from './components/DjMixer'
import { HeroLights } from './components/HeroLights'
import { HeroPioneer } from './components/HeroPioneer'
import SlicedWaves from './components/SlicedWaves'
import { Gallery } from './components/Gallery'
import { MusicDeck } from './components/MusicDeck'
import { SiteHeader } from './components/SiteHeader'
import { SocialBar } from './components/SocialBar'
import { contact, frames, gigs, navItems, platforms, socials, tracks } from './data'
import { useLocale } from './i18n'

export default function App() {
  const { t } = useLocale()

  useEffect(() => {
    const nodes = document.querySelectorAll('.panel, .shot, .veil-close, footer, .hero-copy')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-shown')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#inicio">
        {t.skip}
      </a>
      <SiteHeader items={navItems} />
      <main>
        <section id="inicio" className="hero">
          <HeroLights />
          <HeroPioneer />
          <div className="crystal-stage">
            <CrystalizedBall preset="frost" color="#5ce8ff" />
          </div>
          <div className="hero-copy">
            <div className="name-stage">
              <MaskedHeading
                text="Josué Caballeros"
                tag="h1"
                mediaType="video"
                src="/masked-heading.mp4"
                reveal="scale"
                trigger="view"
                align="right"
                weight={700}
                tracking={-0.03}
                lineHeight={1.02}
                textScale={0.2}
                fillScale={1.25}
                parallax={26}
                drift={18}
                brightness={1.55}
                tint="#d7f7ff"
                outline
                outlineColor="#ecfbff"
                outlineWidth={2.4}
                className="hero-name"
              />
            </div>
            <p className="lede">{t.lede}</p>
          </div>
        </section>
        <MusicDeck tracks={tracks} platforms={platforms} />
        <section id="cabina" className="panel">
          <div className="section-head">
            <p className="kicker">{t.djKicker}</p>
            <h2>{t.djTitle}</h2>
          </div>
          <DjMixer />
        </section>
        <EventList gigs={gigs} />
        <section id="bio" className="panel bio">
          <div className="section-head">
            <p className="kicker">{t.bioKicker}</p>
            <h2>{t.bioTitle}</h2>
          </div>
          <div className="bio-grid">
            {t.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <Gallery frames={frames} />
        <SocialBar links={socials} />
        <Booking contact={contact} />
      </main>
      <section className="veil-close" aria-label={t.veilLabel}>
        <DitherVeil
          src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
          pattern="floyd"
          pixelSize={2}
          inkColor="#0a1014"
          paperColor="#e8f4f8"
          revealRadius={200}
          softness={0.6}
          linger={1}
          fit="contain"
          rimColor="#5ce8ff"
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
            color1="#b8f6ff"
            color2="#5ce8ff"
            color3="#1a7a94"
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
            <img src="/logo-blanco.webp" alt="" />
          </span>
          <div>
            <p>DJ Josué Caballeros</p>
          </div>
        </div>
        <nav aria-label={t.footerNav}>
          <p className="footer-label">{t.footerNav}</p>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{t.nav[item.href]}</a>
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
