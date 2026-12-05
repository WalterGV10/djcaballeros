import { useEffect, useState } from 'react'
import { useLocale } from '../i18n'
import type { GalleryFrame } from '../types'

type GalleryProps = {
  frames: GalleryFrame[]
}

export function Gallery({ frames }: GalleryProps) {
  const { t } = useLocale()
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
        <p className="kicker">{t.galleryKicker}</p>
        <h2>{t.galleryTitle}</h2>
      </div>
      <ul className="gallery">
        {frames.map((frame) => (
          <li key={frame.id} className={frame.wide ? 'shot is-wide' : 'shot'}>
            <button type="button" aria-label={t.alts[frame.id] ?? frame.alt} onClick={() => setOpenId(frame.id)}>
              <img src={frame.src} alt={t.alts[frame.id] ?? frame.alt} />
            </button>
          </li>
        ))}
      </ul>
      {open ? (
        <dialog className="lightbox" open onClick={() => setOpenId(null)}>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={open.src} alt={t.alts[open.id] ?? open.alt} />
            <figcaption>{t.alts[open.id] ?? open.alt}</figcaption>
            <button type="button" onClick={() => setOpenId(null)}>
              {t.close}
            </button>
          </figure>
        </dialog>
      ) : null}
    </section>
  )
}
