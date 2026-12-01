/*
 * Four drum sounds made with Web Audio, the same ones as the animations in
 * ../pocket-drum/animations/js/synth.js (knobs left at the middle). A stand-in
 * for the board's own sound engine, which isn't written yet.
 * Browsers only allow sound after a click, so start() must run in a click handler.
 */

const LEVEL = 0.55;
const DECAY = 1.25;   // decayMul(0.5) in the animations' voices.js

export class DrumSynth {
  ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private quiet = false;

  start() {
    if (!this.ctx) {
      const ctx = (this.ctx = new AudioContext());
      this.out = ctx.createGain();
      this.out.gain.value = this.quiet ? 0 : LEVEL;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      this.out.connect(comp).connect(ctx.destination);
      this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);   // one second of white noise, reused
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return this.ctx.resume();
  }

  /** Silent but still keeping time: the playhead runs on this clock. */
  set muted(quiet: boolean) {
    this.quiet = quiet;
    if (this.out) this.out.gain.value = quiet ? 0 : LEVEL;
  }

  get now() { return this.ctx?.currentTime ?? 0; }

  pause() { return this.ctx?.suspend(); }
  close() { this.ctx?.close(); this.ctx = null; }

  private env(when: number, peak: number, length: number) {
    const g = this.ctx!.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, when + length);
    g.connect(this.out!);
    return g;
  }

  private burst(when: number, length: number, type: BiquadFilterType, freq: number, q: number, dest: AudioNode) {
    const src = this.ctx!.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx!.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    src.connect(f).connect(dest);
    src.start(when, Math.random() * 0.5);
    src.stop(when + length + 0.05);
  }

  /** 0 kick, 1 snare, 2 hat, 3 clap. */
  play(track: number, when: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    if (track === 0) {                        // kick: a sine that drops in pitch
      const len = 0.32 * DECAY;
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(165, when);
      o.frequency.exponentialRampToValueAtTime(48, when + 0.12);
      o.connect(this.env(when, 1, len));
      o.start(when);
      o.stop(when + len + 0.05);
    } else if (track === 1) {                 // snare: a short tone plus filtered noise
      const len = 0.2 * DECAY;
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(185, when);
      o.connect(this.env(when, 0.35, 0.1));
      o.start(when);
      o.stop(when + 0.15);
      this.burst(when, len, "bandpass", 1800, 0.7, this.env(when, 0.7, len));
    } else if (track === 2) {                 // hat: very short, high noise
      const len = 0.07 * DECAY;
      this.burst(when, len, "highpass", 7000, 0.8, this.env(when, 0.3, len));
    } else if (track === 3) {                 // clap: three quick bursts, then a tail
      for (const [dt, peak, len] of [[0, 0.6, 0.012], [0.011, 0.6, 0.012], [0.022, 0.6, 0.2 * DECAY]]) {
        this.burst(when + dt, len, "bandpass", 1100, 1.2, this.env(when + dt, peak, len));
      }
    }
  }
}
