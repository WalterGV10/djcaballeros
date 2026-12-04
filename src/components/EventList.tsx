import type { Gig } from '../types'

type EventListProps = {
  gigs: Gig[]
}

export function EventList({ gigs }: EventListProps) {
  return (
    <section id="eventos" className="panel">
      <div className="section-head">
        <p className="kicker">Eventos</p>
        <h2>Próxima pista.</h2>
      </div>
      {gigs.length === 0 ? (
        <div className="agenda-open">
          <p>Agenda abierta. No hay fechas publicadas todavía.</p>
          <a className="book" href="#booking">
            Proponer una fecha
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
              <span className="status">{gig.status}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
