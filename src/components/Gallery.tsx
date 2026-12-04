import type { GalleryFrame } from '../types'

type GalleryProps = {
  frames: GalleryFrame[]
}

export function Gallery({ frames }: GalleryProps) {
  return (
    <section id="galeria" className="panel">
      <div className="section-head">
        <p className="kicker">Galería</p>
        <h2>Luz, cuerpo, cabina.</h2>
      </div>
      <ul className="gallery">
        {frames.map((frame) => (
          <li key={frame.id} className={`frame tone-${frame.tone}`}>
            <span>{frame.kicker}</span>
            <strong>{frame.title}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}
