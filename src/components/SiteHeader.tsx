import { useState } from 'react'
import type { NavItem } from '../types'

type SiteHeaderProps = {
  items: NavItem[]
}

export function SiteHeader({ items }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" onClick={close}>
        <span className="brand-mark">JC</span>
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
              <a href={item.href} onClick={close}>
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
