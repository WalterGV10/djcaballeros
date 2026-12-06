import { useEffect, useState } from 'react'
import { useLocale } from '../i18n'
import type { NavItem } from '../types'

type SiteHeaderProps = {
  items: NavItem[]
}

export function SiteHeader({ items }: SiteHeaderProps) {
  const { locale, t, toggle } = useLocale()
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('#inicio')
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const sections = ['inicio', ...items.map((item) => item.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setCurrent(`#${visible.target.id}`)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.15, 0.4] },
    )

    sections.forEach((section) => observer.observe(section))

    const onScroll = () => setCompact(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [items])

  function close() {
    setOpen(false)
  }

  return (
    <header className={compact ? 'site-header is-compact' : 'site-header'}>
      <a className="brand" href="#inicio" onClick={close}>
        <span className="brand-mark">
          <img src="/logo-blanco.webp" alt="" />
        </span>
        <span>Josué Caballeros</span>
      </a>
      <nav id="site-nav" className={open ? 'is-open' : undefined} aria-label={t.navLabel}>
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={item.href === '#booking' ? 'nav-booking' : undefined}
                aria-current={current === item.href ? 'true' : undefined}
                onClick={close}
              >
                {t.nav[item.href]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="header-tools">
        <button
          type="button"
          className={open ? 'nav-toggle is-open' : 'nav-toggle'}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.close : t.menu}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
        <button type="button" className="lang-switch" role="switch" aria-checked={locale === 'en'} aria-label={t.langLabel} onClick={toggle}>
          <span className={locale === 'es' ? 'is-on' : undefined}>ES</span>
          <span className={locale === 'en' ? 'is-on' : undefined}>EN</span>
        </button>
        <a className="book header-book" href="#booking" onClick={close}>
          {t.bookingCta}
        </a>
      </div>
    </header>
  )
}
