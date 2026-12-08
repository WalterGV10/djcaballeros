import { useEffect, useState } from 'react'
import { Beams } from './Beams'
import LightRays from './LightRays'

export function HeroLights() {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 860px)')
    const apply = () => setCompact(query.matches)
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])

  return (
    <div className="hero-lights" aria-hidden="true">
      <Beams
        color="#5ce8ff"
        backgroundColor="#07090c"
        rotation={compact ? -18 : -28}
        beamWidth={compact ? 46 : 52}
        speed={0.92}
        waveLength={compact ? 120 : 150}
        depth={1.45}
        sharpness={0.28}
        twist={0.72}
        fillLight={1.15}
        brightness={compact ? 1.85 : 2.25}
        glow={0.9}
        grain={0.06}
        variation={0.35}
        mouseInteraction={!compact}
        quality={1}
        intro
      />
      {!compact ? (
        <LightRays
          raysOrigin="top-left"
          raysColor="#5ce8ff"
          raysSpeed={0.9}
          lightSpread={0.62}
          rayLength={2.6}
          rayDensity={1.05}
          glow={0.55}
          haze={0.28}
          atmosphere={0}
          intensity={0.55}
          pulsating
          followMouse
          mouseInfluence={0.14}
          cursorShadow={false}
          clickPulse
          noiseAmount={0.05}
          opacity={0.7}
          maxDevicePixelRatio={2}
        />
      ) : null}
      <div className="hero-lights-fade" />
    </div>
  )
}
