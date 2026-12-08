import { Beams } from './Beams'

export function HeroLights() {
  return (
    <div className="hero-lights" aria-hidden="true">
      <Beams
        color="#5ce8ff"
        backgroundColor="#07090c"
        rotation={-22}
        beamWidth={120}
        speed={0.45}
        waveLength={220}
        depth={1.05}
        sharpness={0.08}
        twist={0.28}
        fillLight={0.45}
        brightness={0.7}
        glow={0.2}
        grain={0.04}
        variation={0.2}
        mouseInteraction={false}
        quality={1}
      />
      <div className="hero-lights-fade" />
    </div>
  )
}
