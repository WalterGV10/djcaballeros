import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { flushSync } from 'react-dom'
import { createPortal } from 'react-dom'
import { useLocale } from '../i18n'
import type { GalleryFrame } from '../types'

type GalleryProps = {
  frames: GalleryFrame[]
}

type GalleryLayout = 'vertical' | 'horizontal'
type FrameMotion = 'open' | 'next' | 'prev'

export function Gallery({ frames }: GalleryProps) {
  const { t } = useLocale()
  const [layout, setLayout] = useState<GalleryLayout>('vertical')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [motion, setMotion] = useState<FrameMotion>('open')
  const [canMovePrev, setCanMovePrev] = useState(false)
  const [canMoveNext, setCanMoveNext] = useState(true)
  const [dragging, setDragging] = useState(false)
  const stripRef = useRef<HTMLUListElement | null>(null)
  const railRef = useRef<HTMLSpanElement | null>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const swipeX = useRef<number | null>(null)
  const wasOpen = useRef(false)
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const open = openIndex === null ? null : (frames[openIndex] ?? null)
  const horizontal = layout === 'horizontal'

  const close = useCallback(() => {
    setOpenIndex(null)
    const trigger = lastTrigger.current
    requestAnimationFrame(() => trigger?.focus())
  }, [])

  const go = useCallback(
    (delta: number) => {
      setMotion(delta > 0 ? 'next' : 'prev')
      setOpenIndex((current) => {
        if (current === null || frames.length === 0) return current
        return (current + delta + frames.length) % frames.length
      })
    },
    [frames.length],
  )

  const chooseLayout = (next: GalleryLayout) => {
    if (next === layout) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof document.startViewTransition !== 'function') {
      setLayout(next)
      return
    }
    document.startViewTransition(() => {
      flushSync(() => setLayout(next))
    })
  }

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    if (!wasOpen.current) closeRef.current?.focus()
    wasOpen.current = true
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [openIndex, close, go])

  useEffect(() => {
    if (openIndex === null) wasOpen.current = false
  }, [openIndex])

  const paintStrip = useCallback(() => {
    const el = stripRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanMovePrev(el.scrollLeft > 8)
    setCanMoveNext(el.scrollLeft < max - 8)
    if (railRef.current) {
      railRef.current.style.transform = `scaleX(${max <= 0 ? 1 : el.scrollLeft / max})`
    }
    const view = el.getBoundingClientRect()
    const mid = view.left + view.width * 0.5
    const reach = Math.max(view.width * 0.58, 1)
    let spot: HTMLElement | null = null
    let spotFocus = 0
    el.querySelectorAll<HTMLElement>('.shot').forEach((card) => {
      const box = card.getBoundingClientRect()
      const center = box.left + box.width * 0.5
      const focus = Math.max(0, Math.min(1, 1 - Math.abs(center - mid) / reach))
      card.style.setProperty('--focus', focus.toFixed(3))
      if (focus >= spotFocus) {
        spotFocus = focus
        spot = card
      }
    })
    el.querySelectorAll<HTMLElement>('.shot').forEach((card) => {
      card.classList.toggle('is-spot', card === spot && spotFocus > 0.62)
    })
  }, [])

  useEffect(() => {
    const el = stripRef.current
    if (!el || !horizontal) return
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0
      const atEnd = el.scrollLeft >= max - 1 && event.deltaY > 0
      if (atStart || atEnd) return
      el.scrollLeft += event.deltaY
      event.preventDefault()
    }
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        paintStrip()
      })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('scroll', onScroll, { passive: true })
    const observer = new ResizeObserver(onScroll)
    observer.observe(el)
    paintStrip()
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', onScroll)
    }
  }, [horizontal, paintStrip, frames.length])

  useEffect(() => {
    if (horizontal) return
    const root = stripRef.current
    if (!root) return
    const mq = window.matchMedia('(max-width: 860px)')
    let frame = 0
    let listening = false

    const paint = () => {
      frame = 0
      const cards = [...root.querySelectorAll<HTMLElement>('.shot')]
      if (!mq.matches) {
        cards.forEach((card) => card.classList.remove('is-spot'))
        return
      }
      const focusY = window.innerHeight * 0.42
      const reach = Math.max(window.innerHeight * 0.46, 180)
      let pick: HTMLElement | null = null
      let best = Number.POSITIVE_INFINITY
      for (const card of cards) {
        const box = card.getBoundingClientRect()
        if (box.bottom < 0 || box.top > window.innerHeight) continue
        const dist = Math.abs(box.top + box.height * 0.5 - focusY)
        if (dist < best) {
          best = dist
          pick = card
        }
      }
      const lit = pick !== null && best < reach
      for (const card of cards) card.classList.toggle('is-spot', lit && card === pick)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(paint)
    }

    const listen = () => {
      if (listening) return
      listening = true
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll)
    }

    const silence = () => {
      if (!listening) return
      listening = false
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }

    const sync = () => {
      if (mq.matches) {
        listen()
        onScroll()
      } else {
        silence()
        paint()
      }
    }

    sync()
    mq.addEventListener('change', sync)
    return () => {
      window.cancelAnimationFrame(frame)
      silence()
      mq.removeEventListener('change', sync)
      root.querySelectorAll<HTMLElement>('.shot.is-spot').forEach((card) => card.classList.remove('is-spot'))
    }
  }, [horizontal, frames.length])

  const moveStrip = (dir: number) => {
    const el = stripRef.current
    if (!el) return
    const edge = el.getBoundingClientRect().left
    const cards = [...el.querySelectorAll<HTMLElement>('.shot')]
    const current =
      dir > 0
        ? cards.find((card) => card.getBoundingClientRect().right > edge + 24)
        : [...cards].reverse().find((card) => card.getBoundingClientRect().left < edge - 8)
    const step = (current?.getBoundingClientRect().width ?? el.clientWidth * 0.72) + 12
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const onStripPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (!horizontal || event.button !== 0 || event.pointerType !== 'mouse') return
    const el = stripRef.current
    if (!el) return
    drag.current = { x: event.clientX, scroll: el.scrollLeft, moved: false }
  }

  const onStripPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const current = drag.current
    const el = stripRef.current
    if (!current || !el) return
    const dx = event.clientX - current.x
    if (!current.moved && Math.abs(dx) <= 6) return
    if (!current.moved) {
      current.moved = true
      setDragging(true)
      el.setPointerCapture(event.pointerId)
    }
    el.scrollLeft = current.scroll - dx
  }

  const onStripPointerUp = () => {
    if (drag.current?.moved) suppressClick.current = true
    drag.current = null
    setDragging(false)
    paintStrip()
  }

  const tiltFrame = useRef(0)
  const onGalleryPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    onStripPointerMove(event)
    if (horizontal || event.pointerType !== 'mouse') return
    const button = (event.target as HTMLElement).closest('button')
    if (!button || !event.currentTarget.contains(button)) return
    if (tiltFrame.current) return
    const { clientX, clientY } = event
    tiltFrame.current = window.requestAnimationFrame(() => {
      tiltFrame.current = 0
      const box = button.getBoundingClientRect()
      button.style.setProperty('--mx', ((clientX - box.left) / box.width - 0.5).toFixed(3))
      button.style.setProperty('--my', ((clientY - box.top) / box.height - 0.5).toFixed(3))
    })
  }

  const onGalleryPointerLeave = () => {
    onStripPointerUp()
    window.cancelAnimationFrame(tiltFrame.current)
    tiltFrame.current = 0
    stripRef.current?.querySelectorAll<HTMLElement>('.shot button').forEach((button) => {
      button.style.removeProperty('--mx')
      button.style.removeProperty('--my')
    })
  }

  const openFrame = (index: number, trigger: HTMLButtonElement) => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    lastTrigger.current = trigger
    setMotion('open')
    setOpenIndex(index)
  }

  const onSwipeStart = (event: PointerEvent<HTMLDialogElement>) => {
    if (event.pointerType === 'mouse') return
    swipeX.current = event.clientX
  }

  const onSwipeEnd = (event: PointerEvent<HTMLDialogElement>) => {
    if (swipeX.current === null) return
    const dx = event.clientX - swipeX.current
    swipeX.current = null
    if (dx > 56) go(-1)
    if (dx < -56) go(1)
  }

  return (
    <section id="galeria" className="panel">
      <div className="section-head gallery-head">
        <div>
          <p className="kicker">{t.galleryKicker}</p>
          <h2>{t.galleryTitle}</h2>
        </div>
        <div className="lang-switch gallery-layout" role="radiogroup" aria-label={t.galleryLayout}>
          <button
            type="button"
            role="radio"
            aria-checked={layout === 'vertical'}
            className={layout === 'vertical' ? 'is-on' : undefined}
            onClick={() => chooseLayout('vertical')}
          >
            {t.galleryVertical}
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={layout === 'horizontal'}
            className={layout === 'horizontal' ? 'is-on' : undefined}
            onClick={() => chooseLayout('horizontal')}
          >
            {t.galleryHorizontal}
          </button>
        </div>
      </div>
      <div className="gallery-stage">
      <ul
        ref={stripRef}
        className={horizontal ? (dragging ? 'gallery is-row is-dragging' : 'gallery is-row') : 'gallery'}
        onPointerDown={onStripPointerDown}
        onPointerMove={onGalleryPointerMove}
        onPointerUp={onStripPointerUp}
        onPointerCancel={onGalleryPointerLeave}
        onPointerLeave={onGalleryPointerLeave}
      >
        {frames.map((frame, index) => {
          const alt = t.alts[frame.id] ?? frame.alt
          return (
            <li
              key={frame.id}
              className={frame.wide ? 'shot is-wide' : 'shot'}
              style={{ viewTransitionName: `shot-${frame.id}` } as CSSProperties}
            >
              <button type="button" aria-label={alt} onClick={(event) => openFrame(index, event.currentTarget)}>
                <img
                  src={frame.src}
                  alt={alt}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  sizes={frame.wide ? '(max-width: 860px) 92vw, 88vw' : '(max-width: 860px) 46vw, (max-width: 1100px) 46vw, 30vw'}
                />
              </button>
            </li>
          )
        })}
      </ul>
      {horizontal ? (
        <div className="gallery-rail" aria-hidden="true">
          <span ref={railRef} />
        </div>
      ) : null}
      {horizontal ? (
        <>
          <button type="button" className="gallery-move prev" aria-label={t.galleryMovePrev} disabled={!canMovePrev} onClick={() => moveStrip(-1)}>
            <Chevron dir="prev" />
          </button>
          <button type="button" className="gallery-move next" aria-label={t.galleryMoveNext} disabled={!canMoveNext} onClick={() => moveStrip(1)}>
            <Chevron dir="next" />
          </button>
        </>
      ) : null}
      </div>
      {/* El overlay va al body para que un `position: fixed` cubra toda la pantalla. */}
      {open && openIndex !== null
        ? createPortal(
            <dialog
              className={motion === 'open' ? 'lightbox' : `lightbox is-${motion}`}
              open
              aria-modal="true"
              aria-label={t.galleryKicker}
              onClick={close}
              onPointerDown={onSwipeStart}
              onPointerUp={onSwipeEnd}
            >
              <button ref={closeRef} type="button" className="lightbox-close" onClick={close}>
                {t.close}
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label={t.galleryPrev}
                onClick={(event) => {
                  event.stopPropagation()
                  go(-1)
                }}
              >
                <Chevron dir="prev" />
              </button>
              <figure onClick={(event) => event.stopPropagation()}>
                <img key={open.id} src={open.src} alt={t.alts[open.id] ?? open.alt} data-motion={motion} />
              </figure>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label={t.galleryNext}
                onClick={(event) => {
                  event.stopPropagation()
                  go(1)
                }}
              >
                <Chevron dir="next" />
              </button>
              <p className="lightbox-count" aria-live="polite">
                {String(openIndex + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
              </p>
            </dialog>,
            document.body,
          )
        : null}
    </section>
  )
}

function Chevron({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={dir === 'prev' ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
