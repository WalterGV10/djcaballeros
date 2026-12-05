import { useState, type FormEvent } from 'react'
import { useLocale } from '../i18n'
import type { ContactInfo } from '../types'

type BookingProps = {
  contact: ContactInfo
}

export function Booking({ contact }: BookingProps) {
  const { t } = useLocale()
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    const body = [
      `${t.mailName}: ${name}`,
      `${t.mailDate}: ${date || t.toDefine}`,
      `${t.mailCity}: ${city || t.toDefine}`,
      '',
      message,
    ].join('\n')
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(`Booking · ${name || 'DJ Josué Caballeros'}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
  }

  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`
    : ''

  return (
    <section id="booking" className="panel">
      <div className="section-head">
        <p className="kicker">{t.bookingCta}</p>
        <h2>{t.bookingTitle}</h2>
      </div>
      <div className="booking-grid">
        <form className="booking-form" onSubmit={submit}>
          <label>
            {t.name}
            <input required name="nombre" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            {t.eventDate}
            <input type="date" name="fecha" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label>
            {t.city}
            <input name="ciudad" value={city} onChange={(event) => setCity(event.target.value)} />
          </label>
          <label>
            {t.message}
            <textarea
              required
              name="mensaje"
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <button className="book" type="submit">
            {t.writeTo(contact.email)}
          </button>
        </form>
        <aside className="booking-aside">
          <p>{t.formHint}</p>
          <p>
            {t.directMail}{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          {whatsappHref ? (
            <a className="ghost" href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
              <span className="sr-only">{t.newTab}</span>
            </a>
          ) : (
            <p className="fine">{t.whatsappOff}</p>
          )}
        </aside>
      </div>
    </section>
  )
}
