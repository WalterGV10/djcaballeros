import type { SocialLink } from '../types'

type SocialBarProps = {
  links: SocialLink[]
}

export function SocialBar({ links }: SocialBarProps) {
  return (
    <section id="redes" className="panel social-panel">
      <div className="section-head">
        <p className="kicker">Redes</p>
        <h2>Seguir la noche.</h2>
      </div>
      <ul className="socials">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
            >
              <strong>{link.name}</strong>
              <span>
                {link.detail}
                {link.external ? <span className="sr-only"> (se abre en una pestaña nueva)</span> : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
