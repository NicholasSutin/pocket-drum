import { useEffect, useRef, useState, type ReactNode } from "react";

import { GRID, POWER_BLOCKS, POWER_WIRES, SOUND_BLOCKS, SOUND_WIRES, SPARE, type HowBlock, type HowWire } from "../../data/how";
import { Panel } from "../circuit/CircuitSection";
import { BeatDemo } from "./BeatDemo";

/*
 * "How it works": the board in plain words, between the x-ray and the circuit.
 * Four panels in the circuit section's layout: making a beat (playable), the
 * sound path, the power path, and the key grid. Data in app/data/how.ts.
 */

export function HowItWorks() {
  return <section id="how" className="circuit how" aria-labelledby="how-title">
    <header className="circuit-head">
      <p className="eyebrow">How it works</p>
      <h2 id="how-title">Pick, tap,<br /><em>play.</em></h2>
      <p className="how-intro">How you'd make a beat on it, and what happens inside the board when you do. This is how it's designed to work: the board hasn't been built and its firmware isn't written yet.</p>
    </header>

    <Panel id="how-beat" n="01" title="Make a beat in 16 steps" note="Pick a drum, tap the steps where it should hit, and press PLAY. Try it on the board here.">
      <BeatDemo />
    </Panel>

    <Panel id="how-sound" n="02" title="How it makes a sound" note="Every key goes to the brain, a Raspberry Pi RP2350A chip. The drum sounds live on a separate memory chip, because the brain has no storage of its own.">
      <Chain label="Keys go to the brain. The brain reads the sound from memory and sends it to the audio chip, which drives the speaker." blocks={SOUND_BLOCKS} wires={SOUND_WIRES} w={980} h={290} />
      <p className="how-caption">On every step, the brain reads that drum's sound from memory and streams it to the audio chip, which turns the numbers into sound for the speaker or the headphone jack.</p>
    </Panel>

    <Panel id="how-power" n="03" title="How it's powered" note="USB-C charges the battery. Then the power goes through the switch, and splits in two: 3.3 V for the chips and screen, 5 V for the lights and speaker.">
      <Chain label="USB-C, charger, battery and switch in series, then 3.3 volts and a 5 volt boost in parallel." blocks={POWER_BLOCKS} wires={POWER_WIRES} w={990} h={260} power>
        <text className="lane" x="370" y="70" textAnchor="middle">In series: the switch cuts everything</text>
        <text className="lane" x="880" y="134" textAnchor="middle">In parallel</text>
      </Chain>
      <p className="how-caption"><span className="label">Why 5 V?</span>The step lights need at least 3.7 V, and a nearly empty battery gives only 3.0 V. The boost holds 5 V however full the battery is. We caught that on paper, before anything was built (R1). <a href="#c-budget">See the battery curve</a></p>
    </Panel>

    <Panel id="how-keys" n="04" title="23 buttons on 10 pins" note="The brain has 30 pins and 23 keys to read. Giving each key its own pin would use too many, so the keys sit on a grid of 5 rows and 5 columns instead.">
      <KeyGrid />
    </Panel>
  </section>;
}

/** A row of blocks joined by wires that flow: ink for signals, orange for power. */
function Chain({ label, blocks, wires, w, h, power, children }: { label: string; blocks: readonly HowBlock[]; wires: readonly HowWire[]; w: number; h: number; power?: boolean; children?: ReactNode }) {
  return <div className="how-scroll"><svg className={`how-chain${power ? " power" : ""}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
    {wires.map((wire, i) => <path key={i} className="wire" d={wire.d} />)}
    {blocks.map((b) => <g key={b.id} className={`block${b.hot ? " hot" : ""}`}>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} />
      <text className="t" x={b.x + 16} y={b.y + b.h / 2 - 2}>{b.title}</text>
      <text className="s" x={b.x + 16} y={b.y + b.h / 2 + 18}>{b.sub}</text>
    </g>)}
    {children}
  </svg><p className="label how-swipe" aria-hidden="true">Swipe to see it all →</p></div>;
}

/*
 * The key grid. The brain turns on one row at a time (orange) and reads which
 * columns answer. A held key joins its row to its column, so when its row is
 * on, its column lights too. Slowed right down: the real board would scan many
 * times a second. Click a key to hold or let go of it.
 */
const P = 76, GX = 74, GY = 70, K = 38;   // pitch, first row/column, key size (in the SVG's units)
const SPAN = (GRID - 1) * P;

function KeyGrid() {
  const [held, setHeld] = useState<Set<string>>(() => new Set(["2-1"]));
  const [scan, setScan] = useState(2);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setScan((r) => (r + 1) % GRID), 650);
    });
    io.observe(el);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, []);

  const toggle = (id: string) => setHeld((h) => { const n = new Set(h); if (!n.delete(id)) n.add(id); return n; });
  const answers = [...held].filter((id) => +id.split("-")[0] === scan).map((id) => +id.split("-")[1]);

  return <div className="keygrid" ref={box}>
    <figure>
      <svg viewBox={`0 0 ${GX + SPAN + 50} ${GY + SPAN + 50}`} role="group" aria-label="A 5 by 5 grid of keys: rows across, columns down">
        {Array.from({ length: GRID }, (_, c) => <g key={`c${c}`} className={`gline${answers.includes(c) ? " hot" : ""}`}>
          <line x1={GX + c * P} x2={GX + c * P} y1={GY - 46} y2={GY + SPAN + 40} />
          <text x={GX + c * P} y={GY - 54} textAnchor="middle">C{c + 1}</text>
        </g>)}
        {Array.from({ length: GRID }, (_, r) => <g key={`r${r}`} className={`gline${r === scan ? " on" : ""}`}>
          <line x1={GX - 46} x2={GX + SPAN + 40} y1={GY + r * P} y2={GY + r * P} />
          <text x={GX - 54} y={GY + r * P + 4} textAnchor="end">R{r + 1}</text>
        </g>)}
        {Array.from({ length: GRID * GRID }, (_, k) => {
          const r = Math.floor(k / GRID), c = k % GRID, id = `${r}-${c}`;
          const x = GX + c * P - K / 2, y = GY + r * P - K / 2;
          if (SPARE.has(id)) return <rect key={id} className="gkey spare" x={x} y={y} width={K} height={K} rx={6} />;
          const down = held.has(id);
          return <rect key={id} className={`gkey${down ? " down" : ""}${down && r === scan ? " found" : ""}`} x={x} y={y} width={K} height={K} rx={6}
            tabIndex={0} role="button" aria-pressed={down} aria-label={`Key at row ${r + 1}, column ${c + 1}`}
            onClick={() => toggle(id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(id); } }} />;
        })}
      </svg>
      <figcaption className="label">
        Row {scan + 1} on: {answers.length ? `column ${answers.map((c) => c + 1).join(" and ")} answers` : "no column answers"}
      </figcaption>
    </figure>

    <div className="keygrid-text">
      <p className="big"><b>10</b><span className="label">pins for 23 keys</span></p>
      <ul>
        <li>5 rows plus 5 columns is 10 wires to the brain. Two of the 25 spots are spare.</li>
        <li>The brain turns on one row at a time and reads which columns answer. A held key joins its row to its column, so the brain knows exactly which one it is.</li>
        <li>A diode on each key stops false presses when two are held at once, like WRITE and a step.</li>
        <li>The 16 step lights take one more pin: each light passes the data on to the next.</li>
      </ul>
      <p className="label keygrid-note">Slowed right down. Click a key to hold it.</p>
    </div>
  </div>;
}
