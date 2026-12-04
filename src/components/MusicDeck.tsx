import { useEffect, useRef, useState } from 'react'
import type { PlatformLink, Track } from '../types'

type MusicDeckProps = {
  tracks: Track[]
  platforms: PlatformLink[]
}

export function MusicDeck({ tracks, platforms }: MusicDeckProps) {
  const [activeId, setActiveId] = useState<string>(tracks[0]?.id ?? '')
  const [playing, setPlaying] = useState(false)
  const active = tracks.find((track) => track.id === activeId) ?? tracks[0]
  const audioRef = useRef<HTMLAudioElement | null>(null)

  usePulse(active?.bpm ?? 120, playing && !active?.src)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !active?.src) return
    if (playing) {
      void audio.play().catch(() => setPlaying(false))
    } else {
      audio.pause()
    }
  }, [playing, active?.src, active?.id])

  function select(id: string) {
    setActiveId(id)
    setPlaying(true)
  }

  return (
    <section id="musica" className="panel">
      <div className="section-head">
        <p className="kicker">Música</p>
        <h2>Un viaje de atmósfera a euforia.</h2>
      </div>
      <div className="deck">
        <ol className="tracklist">
          {tracks.map((track, index) => {
            const selected = track.id === active?.id
            return (
              <li key={track.id}>
                <button
                  type="button"
                  className={selected ? 'track is-on' : 'track'}
                  aria-pressed={selected}
                  onClick={() => select(track.id)}
                >
                  <span>0{index + 1}</span>
                  <span>
                    <strong>{track.title}</strong>
                    <small>{track.mood}</small>
                  </span>
                  <span>{track.bpm} bpm</span>
                </button>
              </li>
            )
          })}
        </ol>
        {active ? (
          <article className="now-playing" aria-live="polite">
            <p>{playing ? 'Sonando' : 'En cabina'}</p>
            <h3>{active.title}</h3>
            <p>
              {active.mood} · {active.bpm} bpm
            </p>
            <div className={playing ? 'wave is-live' : 'wave'} aria-hidden="true">
              {Array.from({ length: 28 }, (_, bar) => (
                <span key={bar} style={{ animationDelay: `${bar * 0.05}s` }} />
              ))}
            </div>
            {active.src ? (
              <audio ref={audioRef} src={active.src} preload="none" onEnded={() => setPlaying(false)} />
            ) : null}
            <button type="button" className="book play" onClick={() => setPlaying((value) => !value)}>
              {playing ? 'Pausar pulso' : 'Escuchar pulso'}
            </button>
            <p className="fine">
              {active.src
                ? 'Reproducción del archivo del set.'
                : `Pulso de cabina a ${active.bpm} bpm. Cuando haya un mp3, agrégalo en src del tema y este botón lo reproduce.`}
            </p>
          </article>
        ) : null}
      </div>
      <ul className="platforms">
        {platforms.map((platform) => (
          <li key={platform.name}>
            <a href={platform.href} target="_blank" rel="noreferrer">
              <strong>{platform.name}</strong>
              <span>
                {platform.note}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function usePulse(bpm: number, active: boolean) {
  useEffect(() => {
    if (!active) return

    const AudioCtx = window.AudioContext
    const ctx = new AudioCtx()
    let next = ctx.currentTime + 0.05
    const step = 60 / bpm
    let timer = 0
    let stopped = false

    const schedule = () => {
      if (stopped) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(150, next)
      osc.frequency.exponentialRampToValueAtTime(46, next + 0.09)
      gain.gain.setValueAtTime(0.22, next)
      gain.gain.exponentialRampToValueAtTime(0.001, next + 0.14)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(next)
      osc.stop(next + 0.15)
      next += step
      const wait = Math.max(16, (next - ctx.currentTime - 0.08) * 1000)
      timer = window.setTimeout(schedule, wait)
    }

    void ctx.resume().then(schedule)

    return () => {
      stopped = true
      window.clearTimeout(timer)
      void ctx.close()
    }
  }, [bpm, active])
}
