import { useLocale } from '../i18n'
import type { SocialLink } from '../types'

type SocialBarProps = {
  links: SocialLink[]
}

export function SocialBar({ links }: SocialBarProps) {
  const { t } = useLocale()
  return (
    <section id="redes" className="panel social-panel">
      <div className="section-head">
        <p className="kicker">{t.socialKicker}</p>
        <h2>{t.socialTitle}</h2>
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
                {t.socials[link.name] ?? link.detail}
                {link.external ? <span className="sr-only">{t.newTab}</span> : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
