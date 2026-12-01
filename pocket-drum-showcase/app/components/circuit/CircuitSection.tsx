import { useState, type ReactNode } from "react";

import {
  BLOCKS, BOOST_V, FOOTPRINTS, LED_MIN_V, LIPO_CURVE, PIN_TOTAL, PINS, REVISIONS, SPEC, STEPS, WIRES,
} from "../../data/circuit";

/*
 * "The circuit": how the board is wired and how it was designed, as a row of
 * steps (the flowchart) and one panel per step below it. Text stays short:
 * each panel is a number, a title, one line, and a picture or a diagram.
 * All the data is in app/data/circuit.ts.
 */

export function CircuitSection() {
  return <section id="circuit" className="circuit" aria-labelledby="circuit-title">
    <header className="circuit-head">
      <p className="eyebrow">The circuit</p>
      <h2 id="circuit-title">Parts first,<br />then <em>wires.</em></h2>
    </header>

    <Flow />

    <Panel id="c-spec" n="01" title="What it must do" note="The spec came first. Every part follows from it.">
      <ul className="spec">{SPEC.map((s) => <li key={s.small}><b>{s.big}</b><span className="label">{s.small}</span></li>)}</ul>
    </Panel>

    <Panel id="c-parts" n="02" title="19 parts, all in stock" note="Picked from JLCPCB's stock before anything was drawn, about $13 of main parts a board. Here are their KiCad footprints, all at the same scale.">
      <Footprints />
    </Panel>

    <Panel id="c-wiring" n="03" title="How they connect" note="Power runs along the top, signals below. Point at a block for its part.">
      <BlockDiagram />
    </Panel>

    <Panel id="c-budget" n="04" title="Pins and power" note="Two checks on paper: enough pins on the chip, and enough voltage for the lights.">
      <div className="budgets"><PinBudget /><PowerCheck /></div>
    </Panel>

    <Panel id="c-sketch" n="05" title="Six layouts to scale" note="Drawn from the parts' real sizes, with a clash check. B3 won.">
      <Layouts />
    </Panel>

    <Panel id="c-kicad" n="06" title="Checked in KiCad" note="Every footprint on a test board, run through JLCPCB's design rules. Two parts had no CAD data, so we drew them.">
      <KiCad />
    </Panel>

    <Panel id="c-revise" n="07" title="Ten fixes before building" note="Each one caught on paper or in KiCad, and logged.">
      <ol className="revisions">{REVISIONS.map((r) => <li key={r.n} className={r.open ? "open" : ""}>
        <b>R{r.n}</b><span className="label">{r.area}</span><p>{r.title}</p>
      </li>)}</ol>
      <p className="label rev-key"><i />Something still open</p>
    </Panel>

    <Panel id="c-next" n="08" title="Next: schematic and PCB" note="The board is set up in KiCad with its outline, holes and rules. Wiring it up comes next." next>
      <Next />
    </Panel>
  </section>;
}

/** One step: number, title and one line on the left (sticky), the picture or diagram on the right. Also used by How it works. */
export function Panel({ id, n, title, note, next, children }: { id: string; n: string; title: string; note: string; next?: boolean; children: ReactNode }) {
  return <article id={id} className={`c-panel${next ? " next" : ""}`}>
    <div className="c-text">
      <p className="label c-n">{n}</p>
      <h3>{title}</h3>
      <p>{note}</p>
    </div>
    <div className="c-visual">{children}</div>
  </article>;
}

/* The process as a flowchart, with the revision loop drawn under it. */
function Flow() {
  return <nav className="flow" aria-label="How the circuit was designed">
    <ol>
      {STEPS.map((s) => <li key={s.n} className={s.next ? "next" : ""}>
        <a href={`#${s.anchor}`}><span className="label">{s.n}</span><b>{s.title}</b><span className="label">{s.date}</span></a>
      </li>)}
    </ol>
    <div className="flow-loop" aria-hidden="true"><span className="label">R1 to R10 fed back</span></div>
  </nav>;
}

/* Footprints at true scale, gold on black like the board's finish. */
const MM = 9.5;   // pixels per millimetre
function Footprints() {
  return <div className="footprints">
    {FOOTPRINTS.map((row, i) => <div key={i} className="fp-row">
      {row.map((f) => <figure key={f.id}>
        <img src={`/images/circuit/fp/${f.id}.svg`} alt="" width={Math.round(f.w * MM)} height={Math.round(f.h * MM)} loading="lazy" />
        <figcaption>{f.label}{f.count > 1 ? <em> ×{f.count}</em> : null}</figcaption>
      </figure>)}
    </div>)}
    <p className="label fp-scale"><i style={{ width: 10 * MM }} />10 mm</p>
  </div>;
}

/* The block diagram. Hover or focus a block to light up its wires and see its part. */
function BlockDiagram() {
  const [on, setOn] = useState<string | null>(null);
  const linked = new Set<string>();
  if (on) { linked.add(on); for (const w of WIRES) if (w.from === on || w.to === on) { linked.add(w.from); linked.add(w.to); } }
  const block = BLOCKS.find((b) => b.id === on);

  return <div className={`diagram${on ? " focus" : ""}`}>
    <svg viewBox="0 0 1200 600" role="group" aria-label="Block diagram of the Pocket Drum's circuit">
      <text className="lane" x="20" y="14">Power</text>
      <line className="divider" x1="0" x2="1200" y1="190" y2="190" />
      <text className="lane" x="20" y="214">Signals</text>
      {WIRES.map((w, i) => {
        const hot = on !== null && (w.from === on || w.to === on);
        return <g key={i} className={`wire${w.power ? " power" : ""}${hot ? " hot" : ""}${on && !hot ? " dim" : ""}`}>
          <path d={w.d} />
          {w.label ? <text x={w.lx} y={w.ly} textAnchor={w.power ? "end" : w.from === "usb" ? "start" : "middle"}>{w.label}</text> : null}
        </g>;
      })}
      {BLOCKS.map((b) => <g key={b.id} tabIndex={0} role="button" aria-label={`${b.title}: ${b.part}. ${b.why}`}
        className={`block${b.brain ? " brain" : ""}${on === b.id ? " hot" : ""}${on && !linked.has(b.id) ? " dim" : ""}`}
        onPointerEnter={() => setOn(b.id)} onPointerLeave={() => setOn(null)} onFocus={() => setOn(b.id)} onBlur={() => setOn(null)}>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} />
        <text className="t" x={b.x + 14} y={b.brain ? b.y + 34 : b.y + b.h / 2 - 3}>{b.title}</text>
        <text className="s" x={b.x + 14} y={b.brain ? b.y + 54 : b.y + b.h / 2 + 15}>{b.sub}</text>
      </g>)}
    </svg>
    <p className="diagram-info" aria-live="polite">
      {block
        ? <><span className="label">{block.part}<i>{block.lcsc}</i></span>{block.why}</>
        : <span className="label">Point at a block</span>}
    </p>
  </div>;
}

/* 22 of the RP2350A's 30 pins, one square each. */
function PinBudget() {
  const used = PINS.reduce((a, p) => a + p.n, 0);
  const rows = [...PINS, { job: "Spare", n: PIN_TOTAL - used }];
  return <figure className="pins">
    <p className="big"><b>{used}</b><span className="label">of {PIN_TOTAL} pins used</span></p>
    <ul>{rows.map((p) => <li key={p.job} className={p.job === "Spare" ? "spare" : ""}>
      <span className="label">{p.job}</span>
      <span className="cells">{Array.from({ length: p.n }, (_, i) => <i key={i} />)}</span>
    </li>)}</ul>
    <figcaption className="label">RP2350A pin budget</figcaption>
  </figure>;
}

/* Why the 5 V boost: a LiPo sags below what the LEDs need. */
function PowerCheck() {
  const W = 520, H = 250, L = 40, R = 12, T = 16, B = 30;
  const x = (pct: number) => L + ((100 - pct) / 100) * (W - L - R);
  const y = (v: number) => T + ((5.4 - v) / (5.4 - 2.8)) * (H - T - B);
  const curve = LIPO_CURVE.map(([p, v], i) => `${i ? "L" : "M"}${x(p).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  // Where the curve drops under the LEDs' minimum.
  const k = LIPO_CURVE.findIndex(([, v]) => v < LED_MIN_V);
  const [p0, v0] = LIPO_CURVE[k - 1], [p1, v1] = LIPO_CURVE[k];
  const cross = p0 + ((LED_MIN_V - v0) / (v1 - v0)) * (p1 - p0);
  const below = [[cross, LED_MIN_V] as const, ...LIPO_CURVE.slice(k)];
  const fail = below.map(([p, v], i) => `${i ? "L" : "M"}${x(p).toFixed(1)} ${y(v).toFixed(1)}`).join(" ") + ` L${x(0)} ${y(LED_MIN_V)} Z`;

  return <figure className="power-check">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`A typical LiPo falls from 4.2 to 3.0 volts as it empties, under the LEDs' ${LED_MIN_V} volt minimum for the last ${Math.round(cross)} percent. The boost holds ${BOOST_V} volts.`}>
      {[3, 4, 5].map((v) => <g key={v} className="grid"><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} /><text x={L - 8} y={y(v) + 4}>{v} V</text></g>)}
      <path className="fail" d={fail} />
      <line className="min" x1={L} x2={W - R} y1={y(LED_MIN_V)} y2={y(LED_MIN_V)} />
      <text className="note hot" x={L + 8} y={y(LED_MIN_V) + 16}>LEDs need {LED_MIN_V} V</text>
      <text className="note hot" x={x(cross / 2)} y={y(3.1)} textAnchor="middle">Too low</text>
      <path className="lipo" d={curve} />
      <text className="note ink" x={x(96)} y={y(4.2) - 8}>Battery, typical</text>
      <line className="boost" x1={L} x2={W - R} y1={y(BOOST_V)} y2={y(BOOST_V)} />
      <text className="note hot" x={x(96)} y={y(BOOST_V) - 8}>After the boost</text>
      <text className="axis" x={L} y={H - 8}>Full</text>
      <text className="axis" x={W - R} y={H - 8} textAnchor="end">Empty</text>
    </svg>
    <figcaption className="label">Why the 5 V boost (R1)</figcaption>
  </figure>;
}

const LAYOUTS = [
  { id: "a", label: "A", w: 700, h: 483 }, { id: "b", label: "B", w: 500, h: 639 }, { id: "b2", label: "B2", w: 500, h: 701 },
  { id: "b3", label: "B3, chosen", w: 500, h: 639, chosen: true }, { id: "b4", label: "B4", w: 500, h: 701 }, { id: "b5", label: "B5", w: 500, h: 576 },
];
function Layouts() {
  return <div className="layouts">
    {LAYOUTS.map((l) => <figure key={l.id} className={l.chosen ? "chosen" : ""} style={{ flexGrow: l.w / l.h }}>
      <img src={`/images/layouts/layout-${l.id}.webp`} alt={`Layout ${l.label}`} width={l.w} height={l.h} loading="lazy" />
      <figcaption>{l.label}</figcaption>
    </figure>)}
  </div>;
}

function KiCad() {
  return <div className="kicad">
    <figure className="wide"><img src="/images/circuit/kicad-parts-check.webp" alt="KiCad 3D render of a test board holding one of every footprint" width={1170} height={814} loading="lazy" /><figcaption>Every footprint, DRC test board</figcaption></figure>
    <figure><img src="/images/circuit/kicad-front.webp" alt="KiCad render: the OLED panel and the speaker grille slots from the front" width={1100} height={624} loading="lazy" /><figcaption>Screen and grille, front</figcaption></figure>
    <figure><img src="/images/circuit/kicad-back.webp" alt="KiCad render: the speaker under its grille from the back" width={1100} height={624} loading="lazy" /><figcaption>Speaker, back</figcaption></figure>
    <div className="drawings">
      <figure className="drawing"><img src="/images/circuit/oled-panel.svg" alt="Drawing of the OLED panel from its datasheet: plan and side views" width={320} height={274} loading="lazy" /><figcaption>Screen panel, drawn from its datasheet</figcaption></figure>
      <figure className="drawing"><img src="/images/circuit/speaker.svg" alt="Drawing of the speaker from its datasheet: plan and side views" width={320} height={274} loading="lazy" /><figcaption>Speaker, drawn from its datasheet</figcaption></figure>
    </div>
  </div>;
}

function Next() {
  return <div className="next-board">
    <img src="/images/circuit/kicad-board.webp" alt="KiCad 3D render of the empty board: black, 75 by 106 mm, four gold mounting holes" width={772} height={727} loading="lazy" />
    <ul>
      <li><span className="label">Done</span>Board outline, 4 layers, JLCPCB rules</li>
      <li><span className="label">Done</span>All 19 parts with footprints and 3D models</li>
      <li className="todo"><span className="label">Next</span>Schematic</li>
      <li className="todo"><span className="label">Next</span>Place and route the board</li>
      <li className="todo"><span className="label">Next</span>Firmware, tried in a simulator</li>
    </ul>
  </div>;
}
