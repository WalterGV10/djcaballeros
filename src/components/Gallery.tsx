import { useEffect, useState } from 'react'
import type { GalleryFrame } from '../types'

type GalleryProps = {
  frames: GalleryFrame[]
}

export function Gallery({ frames }: GalleryProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const open = frames.find((frame) => frame.id === openId) ?? null

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenId(null)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section id="galeria" className="panel">
      <div className="section-head">
        <p className="kicker">Galería</p>
        <h2>Luz, cuerpo, cabina.</h2>
      </div>
      <ul className="gallery">
        {frames.map((frame) => (
          <li key={frame.id} className={frame.wide ? 'shot is-wide' : 'shot'}>
            <button type="button" aria-label={frame.alt} onClick={() => setOpenId(frame.id)}>
              <img src={frame.src} alt={frame.alt} />
            </button>
          </li>
        ))}
      </ul>
      {open ? (
        <dialog className="lightbox" open onClick={() => setOpenId(null)}>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={open.src} alt={open.alt} />
            <figcaption>{open.alt}</figcaption>
            <button type="button" onClick={() => setOpenId(null)}>
              Cerrar
            </button>
          </figure>
        </dialog>
      ) : null}
    </section>
  )
}
