/**
 * Plato de una tornamesa. Lee el buffer con una posición de punto flotante y
 * un paso con signo, así el audio suena igual hacia adelante que en reversa.
 * AudioBufferSourceNode no admite playbackRate negativo en Chrome.
 */
class DeckProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.channels = []
    this.frames = 0
    this.ratio = 1
    this.position = 0
    this.rate = 0
    this.target = 0
    this.coef = 1
    this.report = 0
    this.loop = false

    this.port.onmessage = ({ data }) => {
      if (data.type === 'load') {
        this.channels = data.channels.map((channel) => new Float32Array(channel))
        this.frames = this.channels[0] ? this.channels[0].length : 0
        this.ratio = data.sampleRate / sampleRate
        this.position = 0
        this.rate = 0
        this.target = 0
        this.loop = Boolean(data.loop)
      } else if (data.type === 'rate') {
        this.target = data.value
        // glide es el tiempo, en segundos, que tarda el plato en llegar a la
        // velocidad pedida. El coeficiente nunca pasa de 1, así no se dispara.
        const seconds = data.glide ?? 0.25
        this.coef = seconds <= 0 ? 1 : 1 - Math.exp(-1 / (seconds * sampleRate))
        if (data.now) this.rate = data.value
      } else if (data.type === 'seek') {
        this.position = Math.max(0, Math.min(this.frames - 1, data.frame))
      }
    }
  }

  process(_inputs, outputs) {
    const output = outputs[0]
    const left = output[0]
    const right = output[1] ?? output[0]
    const sourceLeft = this.channels[0]
    if (!sourceLeft || this.frames === 0) {
      left.fill(0)
      if (right !== left) right.fill(0)
      return true
    }
    const sourceRight = this.channels[1] ?? sourceLeft

    for (let i = 0; i < left.length; i++) {
      this.rate += (this.target - this.rate) * this.coef
      const step = this.rate * this.ratio

      if (this.loop) {
        if (this.position < 0) this.position += this.frames
        if (this.position >= this.frames) this.position -= this.frames
      } else {
        if (this.position < 0) this.position = 0
        if (this.position >= this.frames - 1) {
          this.position = this.frames - 1
          if (step > 0) {
            left[i] = 0
            if (right !== left) right[i] = 0
            continue
          }
        }
      }

      const index = Math.floor(this.position)
      const frac = this.position - index
      const next = Math.min(index + 1, this.frames - 1)
      left[i] = sourceLeft[index] + (sourceLeft[next] - sourceLeft[index]) * frac
      if (right !== left) {
        right[i] = sourceRight[index] + (sourceRight[next] - sourceRight[index]) * frac
      }
      this.position += step
    }

    this.report += left.length
    if (this.report >= 1024) {
      this.report = 0
      this.port.postMessage({ position: this.position / this.frames, rate: this.rate })
    }
    return true
  }
}

registerProcessor('deck-processor', DeckProcessor)
