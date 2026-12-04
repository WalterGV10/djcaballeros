import { useEffect, useState } from 'react'
import type { NavItem } from '../types'

type SiteHeaderProps = {
  items: NavItem[]
}

export function SiteHeader({ items }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('#inicio')
  const [compact, setCompact] = useState(false)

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
          <img src="/logo-blanco.jpg" alt="" />
        </span>
        <span>Josué Caballeros</span>
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Cerrar' : 'Menú'}
      </button>
      <nav id="site-nav" className={open ? 'is-open' : undefined} aria-label="Secciones">
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} aria-current={current === item.href ? 'true' : undefined} onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="book header-book" href="#booking" onClick={close}>
        Booking
      </a>
    </header>
  )
}
