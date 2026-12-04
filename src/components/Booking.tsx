import { useState, type FormEvent } from 'react'
import type { ContactInfo } from '../types'

type BookingProps = {
  contact: ContactInfo
}

export function Booking({ contact }: BookingProps) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    const body = [
      `Nombre: ${name}`,
      `Fecha: ${date || 'por definir'}`,
      `Ciudad: ${city || 'por definir'}`,
      '',
      message,
    ].join('\n')
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(`Booking · ${name || 'DJ Josué Caballeros'}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
  }

  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hola, quiero consultar una fecha para DJ Josué Caballeros.')}`
    : ''

  return (
    <section id="booking" className="panel">
      <div className="section-head">
        <p className="kicker">Booking</p>
        <h2>Cierra la fecha.</h2>
      </div>
      <div className="booking-grid">
        <form className="booking-form" onSubmit={submit}>
          <label>
            Nombre
            <input required name="nombre" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            Fecha del evento
            <input type="date" name="fecha" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label>
            Ciudad
            <input name="ciudad" value={city} onChange={(event) => setCity(event.target.value)} />
          </label>
          <label>
            Mensaje
            <textarea
              required
              name="mensaje"
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <button className="book" type="submit">
            Escribir a {contact.email}
          </button>
        </form>
        <aside className="booking-aside">
          <p>El formulario abre tu correo con el mensaje listo.</p>
          <p>
            Correo directo:{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          {whatsappHref ? (
            <a className="ghost" href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ) : (
            <p className="fine">WhatsApp se activa al poner el número en los datos de contacto.</p>
          )}
        </aside>
      </div>
    </section>
  )
}
