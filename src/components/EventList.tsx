import { useLocale } from '../i18n'
import type { Gig } from '../types'

type EventListProps = {
  gigs: Gig[]
}

export function EventList({ gigs }: EventListProps) {
  const { t } = useLocale()
  return (
    <section id="eventos" className="panel">
      <div className="section-head">
        <p className="kicker">{t.eventsKicker}</p>
        <h2>{t.eventsTitle}</h2>
      </div>
      {gigs.length === 0 ? (
        <div className="agenda-open">
          <p>{t.agendaOpen}</p>
          <a className="book" href="#booking">
            {t.proposeDate}
          </a>
        </div>
      ) : (
        <ul className="gigs">
          {gigs.map((gig) => (
            <li key={gig.id}>
              <time>
                <b>{gig.day}</b>
                {gig.month}
              </time>
              <div>
                <h3>{gig.title}</h3>
                <p>
                  {gig.venue} · {gig.city}
                </p>
              </div>
              <span className="status">{t.status[gig.status] ?? gig.status}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
