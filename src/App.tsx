import { useEffect } from 'react'
import { Booking } from './components/Booking'
import { EventList } from './components/EventList'
import { DjMixer } from './components/DjMixer'
import { HeroLights } from './components/HeroLights'
import { HeroPioneer } from './components/HeroPioneer'
import SlicedWaves from './components/SlicedWaves'
import { Gallery } from './components/Gallery'
import { MusicDeck } from './components/MusicDeck'
import { SetShelf } from './components/SetShelf'
import { SiteHeader } from './components/SiteHeader'
import { SocialBar } from './components/SocialBar'
import { contact, frames, gigs, navItems, platforms, socials, soundcloudSets, tracks, youtubeSets } from './data'
import { useLocale } from './i18n'

export default function App() {
  const { t } = useLocale()

  useEffect(() => {
    const nodes = [...document.querySelectorAll('.panel, .shot, footer, .hero-copy')]
    const nearView = (el: Element) => {
      const box = el.getBoundingClientRect()
      return box.bottom > 0 && box.top < window.innerHeight * 1.18
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-shown')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px 18% 0px', threshold: 0 },
    )
    nodes.forEach((node) => {
      if (nearView(node)) node.classList.add('is-shown')
      else observer.observe(node)
    })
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
          <div className="hero-copy">
            <p className="kicker hero-kicker">{t.heroKicker}</p>
            <h1>
              <span>Josué</span>
              <span>Caballeros</span>
            </h1>
            <p className="lede">{t.lede}</p>
            <div className="hero-actions">
              <a className="book" href="#booking">
                {t.bookingCta}
              </a>
              <a className="ghost" href="#musica">
                {t.heroListen}
              </a>
            </div>
          </div>
        </section>
        <MusicDeck tracks={tracks} platforms={platforms} />
        <SetShelf soundcloud={soundcloudSets} youtube={youtubeSets} />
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
      <footer>
        <div className="footer-waves" aria-hidden="true">
          <SlicedWaves color1="#b8f6ff" color2="#5ce8ff" color3="#1a7a94" />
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
            {navItems.map((href) => (
              <li key={href}>
                <a href={href}>{t.nav[href]}</a>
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
