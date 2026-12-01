import { useCallback, useEffect, useRef, useState } from "react";

import { START, STEP_S, TRACKS } from "../../data/how";
import { DrumSynth } from "./drumSynth";

/*
 * The board's face, flat, with the three controls you need to make a beat:
 * SOUND picks a drum, the 16 step keys set where it hits (the light above a
 * key shows a hit), PLAY loops the 16 steps. The other keys and the knobs are
 * drawn but do nothing here. Sound is Web Audio (drumSynth.ts), scheduled a
 * little ahead on the audio clock so the beat stays steady. It stops when the
 * board scrolls out of view.
 */

const FN = ["FX", "SHIFT", "WRITE", "PLAY"] as const;
const fresh = () => START.map((hits) => Array.from({ length: 16 }, (_, i) => hits.includes(i + 1)));

export function BeatDemo() {
  const [sel, setSel] = useState(0);
  const [pattern, setPattern] = useState(fresh);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(-1);
  const [sound, setSound] = useState(true);

  const board = useRef<HTMLDivElement>(null);
  const synth = useRef<DrumSynth | null>(null);
  const pat = useRef(pattern);
  const timer = useRef(0);
  const pending = useRef<number[]>([]);
  useEffect(() => { pat.current = pattern; }, [pattern]);

  const stop = useCallback(() => {
    window.clearInterval(timer.current);
    timer.current = 0;
    pending.current.forEach(window.clearTimeout);
    pending.current = [];
    synth.current?.pause();
    setPlaying(false);
    setStep(-1);
  }, []);

  const play = async () => {
    const s = (synth.current ??= new DrumSynth());
    s.muted = !sound;
    await s.start();
    let n = 0, next = s.now + 0.05;
    const tick = () => {
      while (next < s.now + 0.12) {             // schedule what falls in the next 120 ms
        const at = next, i = n;
        pat.current.forEach((row, track) => { if (row[i]) s.play(track, at); });
        pending.current.push(window.setTimeout(() => setStep(i), Math.max(0, (at - s.now) * 1000)));
        n = (n + 1) % 16;
        next += STEP_S;
      }
      if (pending.current.length > 32) pending.current = pending.current.slice(-8);
    };
    tick();
    timer.current = window.setInterval(tick, 25);
    setPlaying(true);
  };

  // Stop when the board leaves the screen, and on the way out.
  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && timer.current) stop(); });
    io.observe(el);
    return () => { io.disconnect(); stop(); synth.current?.close(); };
  }, [stop]);

  const toggle = (i: number) => setPattern((p) => p.map((row, t) => t === sel ? row.map((on, j) => j === i ? !on : on) : row));
  const toggleSound = () => { setSound(!sound); if (synth.current) synth.current.muted = sound; };
  const row = pattern[sel];
  const name = TRACKS[sel];

  return <div className="beat">
    <div className="pd" ref={board} role="group" aria-label="The Pocket Drum's controls, playable here">
      <div className="pd-top" aria-hidden="true">
        <div className="pd-screen">
          <p><span>PAT 01</span><i className="pd-batt" /></p>
          <p className="pd-bpm"><b>120</b>BPM<span>{name.toUpperCase()}</span></p>
          <p className="pd-bar">{row.map((on, i) => <i key={i} className={[on ? "on" : "", i === step ? "now" : ""].join(" ")} />)}</p>
          <p><span>{playing ? "PLAYING" : "STOPPED"}</span><span>{step < 0 ? "–" : step + 1}/16</span></p>
        </div>
        <div className="pd-grille" />
      </div>

      <div className="pd-keys">
        <span className="pd-knob" aria-hidden="true" />
        <div className="pd-cell">
          <span className="pd-cap">SOUND</span>
          <button type="button" className="pd-key" onClick={() => setSel((s) => (s + 1) % TRACKS.length)}
            aria-label={`Sound: ${name}. Press for the next drum.`}><b className="pd-mark">1</b></button>
        </div>
        <div className="pd-cell dead" aria-hidden="true"><span className="pd-cap">PATTERN</span><span className="pd-key" /></div>
        <div className="pd-cell dead" aria-hidden="true"><span className="pd-cap">BPM</span><span className="pd-key" /></div>
        <span className="pd-knob hot" aria-hidden="true" />

        {[0, 1, 2, 3].map((r) => <div key={r} className="pd-row">
          {[0, 1, 2, 3].map((c) => {
            const i = r * 4 + c;
            return <div key={i} className="pd-cell">
              <i className={["pd-led", row[i] ? "on" : "", i === step ? "now" : ""].join(" ")} />
              <button type="button" className="pd-key" aria-pressed={row[i]} aria-label={`Step ${i + 1}, ${name}`} onClick={() => toggle(i)}>
                <span className="pd-num">{i + 1}</span>{i === 0 ? <b className="pd-mark">2</b> : null}
              </button>
            </div>;
          })}
          {FN[r] === "PLAY"
            ? <div className="pd-cell">
                <span className="pd-cap">PLAY</span>
                <button type="button" className="pd-key play" aria-pressed={playing} aria-label={playing ? "Stop" : "Play"}
                  onClick={() => (playing ? stop() : play())}><span className="pd-tri" aria-hidden="true" /><b className="pd-mark">3</b></button>
              </div>
            : <div className="pd-cell dead" aria-hidden="true"><span className="pd-cap">{FN[r]}</span><span className="pd-key" /></div>}
        </div>)}
      </div>
    </div>

    <div className="beat-steps">
      <ol>
        <li><b>1</b><span><strong>Press SOUND</strong> to pick a drum. It's on <em>{name}</em>.</span></li>
        <li><b>2</b><span><strong>Tap the steps</strong> where it hits. The light above a step turns orange.</span></li>
        <li><b>3</b><span><strong>Press PLAY.</strong> It loops all 16 steps, one bar of music. The white light is where it is.</span></li>
      </ol>
      <p className="beat-tools">
        <button type="button" className="label" aria-pressed={sound} onClick={toggleSound}>{sound ? "Sound on" : "Sound off"}</button>
        <button type="button" className="label" onClick={() => setPattern(fresh)}>Reset the beat</button>
      </p>
      <p className="label beat-note">A web version of the controls. The knobs and other keys do nothing here, and the board's own firmware isn't written yet.</p>
    </div>
  </div>;
}
