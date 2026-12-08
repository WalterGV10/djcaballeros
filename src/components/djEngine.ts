/**
 * Motor de dos platos. Cada canal recorre trim, ecualizador de tres bandas,
 * filtro de color, fader y crossfader antes de llegar al master.
 */

/** Segundos que tarda el plato en alcanzar la velocidad pedida. */
const GLIDE_PLAY = 0.28
const GLIDE_SCRATCH = 0.004

export type DeckSnapshot = {
  position: number
  rate: number
  level: number
}

export class Deck {
  readonly id: 'a' | 'b'
  private ctx: AudioContext
  private node: AudioWorkletNode
  private trim: GainNode
  private low: BiquadFilterNode
  private mid: BiquadFilterNode
  private high: BiquadFilterNode
  private lowpass: BiquadFilterNode
  private highpass: BiquadFilterNode
  private fader: GainNode
  private cross: GainNode
  private analyser: AnalyserNode
  private meter: Float32Array<ArrayBuffer>
  private frames = 0

  buffer: AudioBuffer | null = null
  duration = 0
  position = 0
  rate = 0
  playing = false
  scratching = false
  tempo = 1
  bpm: number | null = null
  title = ''

  constructor(id: 'a' | 'b', ctx: AudioContext, master: GainNode) {
    this.id = id
    this.ctx = ctx
    this.node = new AudioWorkletNode(ctx, 'deck-processor', { outputChannelCount: [2] })
    this.trim = ctx.createGain()
    this.low = ctx.createBiquadFilter()
    this.mid = ctx.createBiquadFilter()
    this.high = ctx.createBiquadFilter()
    this.lowpass = ctx.createBiquadFilter()
    this.highpass = ctx.createBiquadFilter()
    this.fader = ctx.createGain()
    this.cross = ctx.createGain()
    this.analyser = ctx.createAnalyser()
    this.analyser.fftSize = 256
    this.meter = new Float32Array(this.analyser.fftSize)

    this.low.type = 'lowshelf'
    this.low.frequency.value = 220
    this.mid.type = 'peaking'
    this.mid.frequency.value = 1200
    this.mid.Q.value = 0.9
    this.high.type = 'highshelf'
    this.high.frequency.value = 3800
    this.lowpass.type = 'lowpass'
    this.lowpass.frequency.value = 22050
    this.highpass.type = 'highpass'
    this.highpass.frequency.value = 20

    this.node
      .connect(this.trim)
      .connect(this.low)
      .connect(this.mid)
      .connect(this.high)
      .connect(this.lowpass)
      .connect(this.highpass)
      .connect(this.fader)
      .connect(this.cross)
      .connect(master)
    this.fader.connect(this.analyser)

    this.node.port.onmessage = ({ data }) => {
      this.position = data.position
      this.rate = data.rate
    }
  }

  load(buffer: AudioBuffer, title: string, loop = false) {
    this.buffer = buffer
    this.duration = buffer.duration
    this.frames = buffer.length
    this.title = title
    this.playing = false
    this.position = 0
    const channels: Float32Array[] = []
    for (let c = 0; c < Math.min(2, buffer.numberOfChannels); c++) {
      channels.push(new Float32Array(buffer.getChannelData(c)))
    }
    this.node.port.postMessage(
      { type: 'load', channels, sampleRate: buffer.sampleRate, loop },
      channels.map((channel) => channel.buffer),
    )
  }

  private send(value: number, glide = GLIDE_PLAY, now = false) {
    this.node.port.postMessage({ type: 'rate', value, glide, now })
  }

  play() {
    if (!this.buffer) return
    this.playing = true
    if (!this.scratching) this.send(this.tempo)
  }

  pause() {
    this.playing = false
    if (!this.scratching) this.send(0)
  }

  toggle() {
    if (this.playing) this.pause()
    else this.play()
  }

  /** Vuelve al inicio y deja el plato detenido, como el cue de una cabina. */
  cue() {
    this.playing = false
    this.send(0, GLIDE_PLAY, true)
    this.seek(0)
  }

  seek(ratio: number) {
    if (!this.buffer) return
    this.position = Math.max(0, Math.min(1, ratio))
    this.node.port.postMessage({ type: 'seek', frame: this.position * this.frames })
  }

  setTempo(tempo: number) {
    this.tempo = tempo
    if (this.playing && !this.scratching) this.send(tempo)
  }

  startScratch() {
    if (!this.buffer) return
    this.scratching = true
    this.send(0, GLIDE_SCRATCH, true)
  }

  scratch(rate: number) {
    if (!this.scratching) return
    this.send(rate, GLIDE_SCRATCH)
  }

  endScratch() {
    this.scratching = false
    this.send(this.playing ? this.tempo : 0, GLIDE_SCRATCH)
  }

  /** Empujón del borde del plato, para cuadrar sin perder el ritmo. */
  nudge(amount: number) {
    if (!this.playing || this.scratching) return
    this.send(this.tempo * (1 + amount), GLIDE_SCRATCH)
    window.setTimeout(() => {
      if (this.playing && !this.scratching) this.send(this.tempo)
    }, 180)
  }

  setEq(band: 'low' | 'mid' | 'high', gain: number) {
    const node = band === 'low' ? this.low : band === 'mid' ? this.mid : this.high
    node.gain.setTargetAtTime(gain, this.ctx.currentTime, 0.01)
  }

  /** -1 abre un pasa bajos, +1 un pasa altos, 0 deja el canal limpio. */
  setColour(value: number) {
    const now = this.ctx.currentTime
    if (value < -0.02) {
      const freq = 22050 * Math.pow(180 / 22050, -value)
      this.lowpass.frequency.setTargetAtTime(freq, now, 0.02)
      this.highpass.frequency.setTargetAtTime(20, now, 0.02)
    } else if (value > 0.02) {
      const freq = 20 * Math.pow(4200 / 20, value)
      this.highpass.frequency.setTargetAtTime(freq, now, 0.02)
      this.lowpass.frequency.setTargetAtTime(22050, now, 0.02)
    } else {
      this.lowpass.frequency.setTargetAtTime(22050, now, 0.02)
      this.highpass.frequency.setTargetAtTime(20, now, 0.02)
    }
  }

  setVolume(value: number) {
    this.fader.gain.setTargetAtTime(value, this.ctx.currentTime, 0.01)
  }

  setCross(value: number) {
    this.cross.gain.setTargetAtTime(value, this.ctx.currentTime, 0.01)
  }

  level() {
    this.analyser.getFloatTimeDomainData(this.meter)
    let peak = 0
    for (let i = 0; i < this.meter.length; i++) {
      const sample = Math.abs(this.meter[i])
      if (sample > peak) peak = sample
    }
    return peak
  }

  dispose() {
    this.node.port.onmessage = null
    this.node.disconnect()
  }
}

export class Mixer {
  ctx: AudioContext
  master: GainNode
  a: Deck
  b: Deck

  private constructor(ctx: AudioContext) {
    this.ctx = ctx
    this.master = ctx.createGain()
    this.master.gain.value = 0.85
    this.master.connect(ctx.destination)
    this.a = new Deck('a', ctx, this.master)
    this.b = new Deck('b', ctx, this.master)
    this.setCrossfader(0)
  }

  static async create() {
    const ctx = new AudioContext({ latencyHint: 'interactive' })
    await ctx.audioWorklet.addModule('/deck-processor.js')
    return new Mixer(ctx)
  }

  /** -1 todo en el plato A, +1 todo en el B, con curva de potencia constante. */
  setCrossfader(value: number) {
    const position = (value + 1) / 2
    this.a.setCross(Math.cos((position * Math.PI) / 2))
    this.b.setCross(Math.cos(((1 - position) * Math.PI) / 2))
  }

  setMaster(value: number) {
    this.master.gain.setTargetAtTime(value, this.ctx.currentTime, 0.01)
  }

  resume() {
    if (this.ctx.state === 'suspended') void this.ctx.resume()
  }

  dispose() {
    this.a.dispose()
    this.b.dispose()
    void this.ctx.close()
  }
}

/**
 * Loop sintetizado de cuatro compases, para que la cabina suene aunque el
 * visitante no tenga un mp3 a mano.
 */
export function demoLoop(ctx: AudioContext, bpm: number, variant: number) {
  const beat = 60 / bpm
  const bars = 4
  const length = Math.floor(ctx.sampleRate * beat * 4 * bars)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  const left = buffer.getChannelData(0)
  const right = buffer.getChannelData(1)
  const root = variant === 0 ? 55 : 41.2
  let seed = 1337 + variant * 91

  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  const put = (at: number, value: number) => {
    const index = Math.floor(at)
    if (index < 0 || index >= length) return
    left[index] += value
    right[index] += value
  }

  const sixteenths = bars * 16
  for (let step = 0; step < sixteenths; step++) {
    const at = step * (beat / 4) * ctx.sampleRate

    if (step % 4 === 0) {
      const span = Math.floor(ctx.sampleRate * 0.34)
      for (let i = 0; i < span; i++) {
        const time = i / ctx.sampleRate
        const freq = 48 + 110 * Math.exp(-time * 42)
        const amp = Math.exp(-time * 9) * 0.92
        put(at + i, Math.sin(2 * Math.PI * freq * time) * amp)
      }
    }

    if (step % 8 === 4) {
      const span = Math.floor(ctx.sampleRate * 0.2)
      for (let i = 0; i < span; i++) {
        const amp = Math.exp(-(i / ctx.sampleRate) * 16) * 0.3
        put(at + i, (random() * 2 - 1) * amp)
      }
    }

    if (step % 2 === 1) {
      const span = Math.floor(ctx.sampleRate * 0.05)
      for (let i = 0; i < span; i++) {
        const amp = Math.exp(-(i / ctx.sampleRate) * 90) * 0.16
        put(at + i, (random() * 2 - 1) * amp)
      }
    }

    if (step % 2 === 0) {
      const degree = [0, 0, 3, 0, 0, 5, 3, 0][Math.floor(step / 2) % 8]
      const freq = root * Math.pow(2, degree / 12)
      const span = Math.floor(ctx.sampleRate * beat * 0.22)
      for (let i = 0; i < span; i++) {
        const time = i / ctx.sampleRate
        const phase = (freq * time) % 1
        const amp = Math.min(1, time * 160) * Math.exp(-time * 7) * 0.32
        put(at + i, (phase * 2 - 1) * amp)
      }
    }
  }

  for (let i = 0; i < length; i++) {
    left[i] = Math.tanh(left[i] * 1.1)
    right[i] = left[i]
  }
  return buffer
}

/** Picos del tema para dibujar la onda sin recorrer el buffer en cada frame. */
export function peaks(buffer: AudioBuffer, buckets: number) {
  const data = buffer.getChannelData(0)
  const size = Math.floor(data.length / buckets)
  const result = new Float32Array(buckets)
  for (let i = 0; i < buckets; i++) {
    let peak = 0
    const start = i * size
    for (let j = 0; j < size; j += 16) {
      const sample = Math.abs(data[start + j])
      if (sample > peak) peak = sample
    }
    result[i] = peak
  }
  return result
}
