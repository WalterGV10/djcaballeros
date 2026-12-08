import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useLocale } from '../i18n'
import { demoLoop, Mixer, peaks, type Deck } from './djEngine'
import './DjMixer.css'

type DeckInfo = {
  title: string
  bpm: number | null
  loading: boolean
  demo: boolean
}

const EMPTY: DeckInfo = { title: '', bpm: null, loading: false, demo: false }
/** 33⅓ rpm, para que el giro del plato coincida con el del vinilo. */
const REV_PER_SECOND = 100 / 180
const EQ_MIN = -26
const EQ_MAX = 6

function dialDeg(value: number, min: number, max: number) {
  return -135 + ((value - min) / (max - min)) * 270
}

function clock(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export function DjMixer() {
  const { t } = useLocale()
  const mixerRef = useRef<Mixer | null>(null)
  const peaksRef = useRef<Record<'a' | 'b', Float32Array | null>>({ a: null, b: null })
  const waveRefs = useRef<Record<'a' | 'b', HTMLCanvasElement | null>>({ a: null, b: null })
  const platterRefs = useRef<Record<'a' | 'b', HTMLDivElement | null>>({ a: null, b: null })
  const timeRefs = useRef<Record<'a' | 'b', HTMLSpanElement | null>>({ a: null, b: null })
  const meterRefs = useRef<Record<'a' | 'b', HTMLSpanElement | null>>({ a: null, b: null })

  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState<Record<'a' | 'b', DeckInfo>>({ a: EMPTY, b: EMPTY })
  const [playing, setPlaying] = useState<Record<'a' | 'b', boolean>>({ a: false, b: false })
  const [pitch, setPitch] = useState<Record<'a' | 'b', number>>({ a: 0, b: 0 })

  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let mixer: Mixer | null = null
    let alive = true
    let frame = 0
    let onScreen = false
    let started = false

    const paint = (deck: Deck, side: 'a' | 'b') => {
      const canvas = waveRefs.current[side]
      const data = peaksRef.current[side]
      if (canvas && data) {
        const ratio = Math.min(window.devicePixelRatio || 1, 2)
        const width = canvas.clientWidth
        const height = canvas.clientHeight
        if (canvas.width !== width * ratio || canvas.height !== height * ratio) {
          canvas.width = width * ratio
          canvas.height = height * ratio
        }
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
          ctx.clearRect(0, 0, width, height)
          const step = width / data.length
          const middle = height / 2
          ctx.fillStyle = 'rgba(92,232,255,0.08)'
          ctx.fillRect(0, middle - 0.5, width, 1)
          for (let i = 0; i < data.length; i++) {
            const size = Math.max(1.5, data[i] * height * 0.9)
            const played = i / data.length <= deck.position
            ctx.fillStyle = played ? '#5ce8ff' : 'rgba(255,255,255,0.18)'
            ctx.fillRect(i * step, middle - size / 2, Math.max(1, step - 0.4), size)
          }
          const needle = deck.position * width
          ctx.fillStyle = '#fff'
          ctx.fillRect(needle - 1, 0, 2, height)
          ctx.beginPath()
          ctx.moveTo(needle, 0)
          ctx.lineTo(needle + 5, 8)
          ctx.lineTo(needle - 5, 8)
          ctx.closePath()
          ctx.fill()
        }
      }

      const platter = platterRefs.current[side]
      if (platter) {
        const turns = deck.position * deck.duration * REV_PER_SECOND
        platter.style.transform = `rotate(${turns * 360}deg)`
      }

      const time = timeRefs.current[side]
      if (time) {
        const played = deck.position * deck.duration
        time.textContent = `${clock(played)} / ${clock(deck.duration)}`
      }

      const meter = meterRefs.current[side]
      if (meter) meter.style.transform = `scaleY(${Math.min(1, deck.level() * 1.4)})`
    }

    const draw = () => {
      if (!alive || !mixer) return
      frame = 0
      paint(mixer.a, 'a')
      paint(mixer.b, 'b')
      if (onScreen) frame = requestAnimationFrame(draw)
    }

    const kick = () => {
      if (!alive || !mixer || frame) return
      frame = requestAnimationFrame(draw)
    }

    // La cabina enciende cerca de la sección, no al cargar la página.
    const start = () => {
      if (started) return
      started = true
      Mixer.create()
        .then((created) => {
          if (!alive) {
            created.dispose()
            return
          }
          mixer = created
          mixerRef.current = created
          setReady(true)
          kick()
        })
        .catch(() => setError('audio'))
    }

    const node = rootRef.current
    let observer: IntersectionObserver | null = null
    if (node && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          onScreen = entries.some((entry) => entry.isIntersecting)
          if (!onScreen) return
          start()
          kick()
        },
        { rootMargin: '160px' },
      )
      observer.observe(node)
    } else {
      onScreen = true
      start()
    }

    return () => {
      alive = false
      observer?.disconnect()
      cancelAnimationFrame(frame)
      mixer?.dispose()
      mixerRef.current = null
    }
  }, [])

  const deckOf = (side: 'a' | 'b') => (side === 'a' ? mixerRef.current?.a : mixerRef.current?.b)

  async function loadFile(side: 'a' | 'b', file: File) {
    const mixer = mixerRef.current
    const deck = deckOf(side)
    if (!mixer || !deck) return
    setInfo((current) => ({ ...current, [side]: { ...EMPTY, loading: true } }))
    try {
      const buffer = await mixer.ctx.decodeAudioData(await file.arrayBuffer())
      deck.load(buffer, file.name.replace(/\.[^.]+$/, ''))
      peaksRef.current[side] = peaks(buffer, 900)
      setPlaying((current) => ({ ...current, [side]: false }))
      setInfo((current) => ({
        ...current,
        [side]: { title: deck.title, bpm: null, loading: true, demo: false },
      }))
      try {
        const { guess } = await import('web-audio-beat-detector')
        const { bpm } = await guess(buffer)
        deck.bpm = bpm
        setInfo((current) => ({ ...current, [side]: { title: deck.title, bpm, loading: false, demo: false } }))
      } catch {
        setInfo((current) => ({
          ...current,
          [side]: { title: deck.title, bpm: null, loading: false, demo: false },
        }))
      }
    } catch {
      setInfo((current) => ({ ...current, [side]: EMPTY }))
      setError('decode')
    }
  }

  function loadDemo(side: 'a' | 'b') {
    const mixer = mixerRef.current
    const deck = deckOf(side)
    if (!mixer || !deck) return
    mixer.resume()
    const bpm = side === 'a' ? 126 : 132
    const buffer = demoLoop(mixer.ctx, bpm, side === 'a' ? 0 : 1)
    deck.load(buffer, side === 'a' ? t.dj.demoA : t.dj.demoB, true)
    deck.bpm = bpm
    peaksRef.current[side] = peaks(buffer, 900)
    setPlaying((current) => ({ ...current, [side]: false }))
    setInfo((current) => ({ ...current, [side]: { title: deck.title, bpm, loading: false, demo: true } }))
  }

  function toggle(side: 'a' | 'b') {
    const deck = deckOf(side)
    if (!deck?.buffer) return
    mixerRef.current?.resume()
    deck.toggle()
    setPlaying((current) => ({ ...current, [side]: deck.playing }))
  }

  function cue(side: 'a' | 'b') {
    const deck = deckOf(side)
    if (!deck?.buffer) return
    deck.cue()
    setPlaying((current) => ({ ...current, [side]: false }))
  }

  function sync(side: 'a' | 'b') {
    const deck = deckOf(side)
    const other = deckOf(side === 'a' ? 'b' : 'a')
    if (!deck?.bpm || !other?.bpm) return
    const target = other.bpm * other.tempo
    const ratio = Math.max(0.5, Math.min(2, target / deck.bpm))
    deck.setTempo(ratio)
    setPitch((current) => ({ ...current, [side]: (ratio - 1) * 100 }))
  }

  function seek(side: 'a' | 'b', event: React.MouseEvent<HTMLCanvasElement>) {
    const deck = deckOf(side)
    if (!deck?.buffer) return
    const rect = event.currentTarget.getBoundingClientRect()
    deck.seek((event.clientX - rect.left) / rect.width)
  }

  function platterDown(side: 'a' | 'b', event: React.PointerEvent<HTMLDivElement>) {
    const deck = deckOf(side)
    if (!deck?.buffer) return
    mixerRef.current?.resume()
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const radius = rect.width / 2
    const dist = Math.hypot(event.clientX - cx, event.clientY - cy) / radius
    // El aro exterior empuja el tempo; el vinilo raya.
    const rim = dist > 0.82
    let angle = Math.atan2(event.clientY - cy, event.clientX - cx)
    let stamp = performance.now()
    if (!rim) {
      deck.startScratch()
      target.classList.add('is-cut')
    }
    try {
      target.setPointerCapture(event.pointerId)
    } catch {
      /* se sigue sin captura */
    }

    const move = (pointer: PointerEvent) => {
      const next = Math.atan2(pointer.clientY - cy, pointer.clientX - cx)
      let delta = next - angle
      if (delta > Math.PI) delta -= Math.PI * 2
      if (delta < -Math.PI) delta += Math.PI * 2
      const now = performance.now()
      const elapsed = Math.max(8, now - stamp) / 1000
      angle = next
      stamp = now
      if (rim) {
        if (Math.abs(delta) > 0.035) deck.nudge(delta > 0 ? 0.1 : -0.1)
        return
      }
      const turns = delta / (Math.PI * 2)
      deck.scratch(Math.max(-8, Math.min(8, turns / elapsed / REV_PER_SECOND)))
    }

    const up = () => {
      if (!rim) {
        deck.endScratch()
        target.classList.remove('is-cut')
      }
      try {
        target.releasePointerCapture(event.pointerId)
      } catch {
        /* nunca se capturó */
      }
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerup', up)
      target.removeEventListener('pointercancel', up)
    }

    target.addEventListener('pointermove', move)
    target.addEventListener('pointerup', up)
    target.addEventListener('pointercancel', up)
  }

  const renderDeck = (side: 'a' | 'b') => {
    const data = info[side]
    const label = side.toUpperCase()
    const live = data.bpm ? Math.round(data.bpm * (1 + pitch[side] / 100)) : null
    // El loop de prueba se nombra desde el idioma activo; un mp3 guarda el suyo.
    const title = data.demo ? (side === 'a' ? t.dj.demoA : t.dj.demoB) : data.title

    return (
      <article className="dj-deck" data-side={side}>
        <header className="dj-deck-top">
          <span className="dj-deck-id">{label}</span>
          <div className="dj-deck-meta">
            <strong>{title || t.dj.empty}</strong>
            <span ref={(node) => void (timeRefs.current[side] = node)}>0:00 / 0:00</span>
          </div>
          <span className="dj-deck-bpm">
            {live ? `${live} BPM` : data.loading ? '···' : '—'}
          </span>
        </header>

        <canvas
          className="dj-wave"
          ref={(node) => void (waveRefs.current[side] = node)}
          onClick={(event) => seek(side, event)}
        />

        <div className="dj-deck-body">
          <button
            type="button"
            className={playing[side] ? 'dj-motor is-on' : 'dj-motor'}
            aria-label={t.dj.motor}
            aria-pressed={playing[side]}
            onClick={() => toggle(side)}
          />
          <div
            className={playing[side] ? 'dj-platter is-on' : 'dj-platter'}
            onPointerDown={(event) => platterDown(side, event)}
            role="slider"
            tabIndex={0}
            aria-label={t.dj.platter}
            aria-valuetext={title || t.dj.empty}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') deckOf(side)?.nudge(-0.12)
              if (event.key === 'ArrowRight') deckOf(side)?.nudge(0.12)
            }}
          >
            <div className="dj-platter-face" ref={(node) => void (platterRefs.current[side] = node)}>
              <span className="dj-platter-strobe" />
            </div>
            <span className="dj-spindle" />
            <span className="dj-arm" />
          </div>

          <div className="dj-pitch">
            <label>
              <span className="sr-only">{t.dj.pitch}</span>
              <input
                type="range"
                min={-8}
                max={8}
                step={0.1}
                value={pitch[side]}
                onChange={(event) => {
                  const next = Number(event.target.value)
                  setPitch((current) => ({ ...current, [side]: next }))
                  deckOf(side)?.setTempo(1 + next / 100)
                }}
              />
            </label>
            <span className="dj-pitch-value">
              {pitch[side] > 0 ? '+' : ''}
              {pitch[side].toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="dj-transport">
          <button type="button" className="dj-pad" onClick={() => cue(side)}>
            {t.dj.cue}
          </button>
          <button
            type="button"
            className={playing[side] ? 'dj-pad dj-play is-on' : 'dj-pad dj-play'}
            onClick={() => toggle(side)}
          >
            {playing[side] ? t.dj.pause : t.dj.play}
          </button>
          <button type="button" className="dj-pad" onClick={() => sync(side)}>
            {t.dj.sync}
          </button>
          <button type="button" className="dj-pad" onClick={() => loadDemo(side)}>
            {t.dj.demo}
          </button>
          <label className="dj-pad dj-load">
            {t.dj.load}
            <input
              type="file"
              accept="audio/*"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void loadFile(side, file)
                event.target.value = ''
              }}
            />
          </label>
        </div>
      </article>
    )
  }

  const renderChannel = (side: 'a' | 'b') => (
    <div className="dj-channel">
      <span className="dj-channel-id">{side.toUpperCase()}</span>
      {(['high', 'mid', 'low'] as const).map((band) => (
        <label key={band} className="dj-knob">
          <span>{t.dj[band]}</span>
          <span className="dj-dial" style={{ '--rot': `${dialDeg(0, EQ_MIN, EQ_MAX)}deg` } as CSSProperties}>
            <input
              type="range"
              min={EQ_MIN}
              max={EQ_MAX}
              step={0.5}
              defaultValue={0}
              onChange={(event) => {
                const next = Number(event.target.value)
                deckOf(side)?.setEq(band, next)
                event.currentTarget.parentElement?.style.setProperty('--rot', `${dialDeg(next, EQ_MIN, EQ_MAX)}deg`)
              }}
            />
          </span>
        </label>
      ))}
      <label className="dj-knob">
        <span>{t.dj.filter}</span>
          <span className="dj-dial" style={{ '--rot': `${dialDeg(0, -1, 1)}deg` } as CSSProperties}>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.01}
            defaultValue={0}
            onChange={(event) => {
              const next = Number(event.target.value)
              deckOf(side)?.setColour(next)
              event.currentTarget.parentElement?.style.setProperty('--rot', `${dialDeg(next, -1, 1)}deg`)
            }}
          />
        </span>
      </label>
      <div className="dj-fader">
        <span className="dj-meter">
          <span ref={(node) => void (meterRefs.current[side] = node)} />
        </span>
        <label>
          <span className="sr-only">{t.dj.volume}</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            defaultValue={1}
            onChange={(event) => deckOf(side)?.setVolume(Number(event.target.value))}
          />
        </label>
      </div>
    </div>
  )

  return (
    <div className="dj" ref={rootRef}>
      <div className="dj-decks">
        {renderDeck('a')}
        <div className="dj-mixer">
          {renderChannel('a')}
          {renderChannel('b')}
          <label className="dj-crossfader">
            <span className="dj-cross-ends">
              <b>A</b>
              <span className="sr-only">{t.dj.crossfader}</span>
              <b>B</b>
            </span>
            <input
              type="range"
              min={-1}
              max={1}
              step={0.01}
              defaultValue={0}
              onChange={(event) => mixerRef.current?.setCrossfader(Number(event.target.value))}
            />
          </label>
          <label className="dj-master">
            <span>{t.dj.master}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              defaultValue={0.85}
              onChange={(event) => mixerRef.current?.setMaster(Number(event.target.value))}
            />
          </label>
        </div>
        {renderDeck('b')}
      </div>
      <p className="fine dj-note">
        {error === 'audio' ? t.dj.unsupported : error === 'decode' ? t.dj.badFile : ready ? t.dj.hint : t.dj.booting}
      </p>
    </div>
  )
}
