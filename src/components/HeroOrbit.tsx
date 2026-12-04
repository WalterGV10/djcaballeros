export function HeroOrbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <g className="spin">
          <polygon points="200,40 340,200 200,360 60,200" className="stroke-lime" />
          <polygon points="200,78 302,200 200,322 98,200" className="stroke-cyan" />
          <line x1="60" y1="200" x2="340" y2="200" className="stroke-magenta" />
          <line x1="200" y1="40" x2="200" y2="360" className="stroke-magenta" />
        </g>
        <g className="spin spin-back">
          <polygon points="200,110 270,200 200,290 130,200" className="stroke-lime" />
          <line x1="130" y1="110" x2="270" y2="290" className="stroke-cyan" />
          <line x1="270" y1="110" x2="130" y2="290" className="stroke-magenta" />
        </g>
      </svg>
    </div>
  )
}
