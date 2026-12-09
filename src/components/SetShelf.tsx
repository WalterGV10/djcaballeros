import { useEffect, useRef, useState, type RefObject } from 'react'
import { useLocale } from '../i18n'
import type { HostedSet } from '../types'

type StageKind = 'soundcloud' | 'youtube'

type SetShelfProps = {
  soundcloud: HostedSet[]
  youtube: HostedSet[]
}

export function SetShelf({ soundcloud, youtube }: SetShelfProps) {
  const { t } = useLocale()
  return (
    <section id="sets" className="panel">
      <div className="section-head">
        <p className="kicker">{t.setsKicker}</p>
        <h2>{t.setsTitle}</h2>
      </div>
      <div className="set-stages">
        <SetStage id="soundcloud" kind="soundcloud" label={t.scLead} sets={soundcloud} empty={t.setsEmpty} openLabel={t.openSet} />
        <SetStage id="youtube" kind="youtube" label={t.ytLead} sets={youtube} empty={t.setsEmpty} openLabel={t.openSet} />
      </div>
    </section>
  )
}

function SetStage({
  id,
  kind,
  label,
  sets,
  empty,
  openLabel,
}: {
  id: string
  kind: StageKind
  label: string
  sets: HostedSet[]
  empty: string
  openLabel: string
}) {
  const playable = sets.flatMap((set) => {
    const embed = kind === 'soundcloud' ? soundcloudEmbed(set.url) : youtubeEmbed(set.url)
    return embed ? [{ ...set, embed }] : []
  })
  const [activeId, setActiveId] = useState(playable[0]?.id ?? '')
  const active = playable.find((set) => set.id === activeId) ?? playable[0]
  const frame = useRef<HTMLDivElement>(null)
  const near = useNear(frame, Boolean(active))

  return (
    <article id={id} className="set-stage">
      <header>
        <h3>{label}</h3>
      </header>
      {playable.length > 1 ? (
        <ol className="set-list">
          {playable.map((set, index) => {
            const selected = set.id === active?.id
            return (
              <li key={set.id}>
                <button
                  type="button"
                  className={selected ? 'is-on' : undefined}
                  aria-pressed={selected}
                  onClick={() => setActiveId(set.id)}
                >
                  <span>0{index + 1}</span>
                  <strong>{setTitle(set)}</strong>
                </button>
              </li>
            )
          })}
        </ol>
      ) : null}
      <div ref={frame} className={kind === 'youtube' ? 'set-player is-video' : 'set-player is-audio'}>
        {active && near ? (
          <iframe
            title={setTitle(active)}
            src={active.embed}
            loading="lazy"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <p>{active ? setTitle(active) : empty}</p>
        )}
      </div>
      {active ? (
        <a href={active.url} target="_blank" rel="noreferrer">
          {openLabel}
        </a>
      ) : null}
    </article>
  )
}

function setTitle(set: HostedSet) {
  if (set.title?.trim()) return set.title.trim()
  try {
    const slug = new URL(set.url).pathname.split('/').filter(Boolean).pop()
    if (!slug) return set.id
    return decodeURIComponent(slug).replace(/[-_]+/g, ' ')
  } catch {
    return set.id
  }
}

function useNear(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    if (!enabled) return undefined
    const node = ref.current
    if (!node) return undefined
    if (node.getBoundingClientRect().top < window.innerHeight + 160) {
      setNear(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '160px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled, ref])

  return near
}

function soundcloudEmbed(url: string) {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  const host = parsed.hostname.replace(/^www\./, '')
  if (host !== 'soundcloud.com' && host !== 'on.soundcloud.com' && host !== 'm.soundcloud.com') return null
  const params = new URLSearchParams({
    url,
    color: '5ce8ff',
    auto_play: 'false',
    hide_related: 'true',
    show_comments: 'false',
    show_user: 'true',
    show_reposts: 'false',
    show_teaser: 'false',
    visual: 'false',
  })
  return `https://w.soundcloud.com/player/?${params.toString()}`
}

function youtubeEmbed(url: string) {
  const bare = url.trim()
  if (/^[\w-]{11}$/.test(bare)) return `https://www.youtube-nocookie.com/embed/${bare}?rel=0`
  let parsed: URL
  try {
    parsed = new URL(bare)
  } catch {
    return null
  }
  const host = parsed.hostname.replace(/^(www|m)\./, '')
  if (host !== 'youtube.com' && host !== 'youtu.be' && host !== 'music.youtube.com' && host !== 'youtube-nocookie.com') {
    return null
  }
  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0]
    return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null
  }
  const video = parsed.searchParams.get('v')
  if (video) return `https://www.youtube-nocookie.com/embed/${video}?rel=0`
  const parts = parsed.pathname.split('/').filter(Boolean)
  if ((parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live' || parts[0] === 'v') && parts[1]) {
    return `https://www.youtube-nocookie.com/embed/${parts[1]}?rel=0`
  }
  const list = parsed.searchParams.get('list')
  if (list) return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(list)}`
  return null
}
