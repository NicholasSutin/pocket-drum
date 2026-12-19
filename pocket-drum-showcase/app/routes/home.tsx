import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";

import { CircuitSection } from "../components/circuit/CircuitSection";
import { HowItWorks } from "../components/how/HowItWorks";
import { ProcessSection } from "../components/ProcessSection";
import { PROCESS, RENDERS } from "../data/gallery";
import { CALLOUTS, STOPS } from "../data/pocket-drum";
import type { Route } from "./+types/home";

const ExplodedViewer = lazy(() => import("../components/three/ExplodedViewer").then((module) => ({ default: module.ExplodedViewer })));

export function meta({}: Route.MetaArgs) {
  return [{ title: "Pocket Drum — Showcase" }, { name: "description", content: "Pocket Drum: a 16-step drum machine circuit board, designed for ENGR 1000 (Track 1). How it works, part by part, the circuit, renders, and our process, reflections and growth." }];
}

/** The four-finish lineup, shown again edge to edge under "Questions?" at the very bottom. */
const LINEUP = RENDERS.find((r) => r.src.endsWith("/lineup.webp"))!;

const LAST = STOPS.length - 1;
const SCREENS_PER_STOP = 0.95;

/** Text for each stop: the sketch's callout names, one short line each. */
const COPY = STOPS.map((stop, i) => {
  if (stop.callout !== null) {
    const c = CALLOUTS[stop.callout];
    return { n: String(c.n).padStart(2, "0"), title: c.title, note: c.note };
  }
  return i === 0
    ? { n: "MVP board", title: "Part by part", note: "The eleven callouts from the paper sketch" }
    : { n: "Assembled", title: "Back together", note: "Eleven parts on one 75 × 106 mm board" };
});

/** Scroll position through the story, in stops (0 … LAST). Kept in a ref: the 3D view reads it every frame. */
function useStoryProgress() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  useEffect(() => {
    const update = () => {
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const run = Math.max(1, r.height - window.innerHeight);
      progress.current = Math.min(1, Math.max(0, -r.top / run)) * LAST;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const goTo = useCallback((stop: number) => {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (stop / LAST) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  }, []);
  return { section, progress, goTo };
}

export default function Home() {
  const { section, progress, goTo } = useStoryProgress();
  const [stop, setStop] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const callout = STOPS[stop]?.callout ?? null;

  return <main className="showcase">
    <section id="start" className="opening">
      <div className="opening-title">
        <p className="eyebrow">ENGR 1000, Track 1</p>
        <h1>Pocket<br /><em>Drum</em></h1>
        <p>A 16-step drum machine explored from the outside in.</p>
        <span className="scroll-cue">Scroll to disassemble<b>↓</b></span>
      </div>
      <div className="wip" role="group" aria-label="Early sketches and the first render">
        {PROCESS.map((p) => <figure key={p.src}>
          <img src={p.src} alt={p.alt} width={p.width} height={p.height} decoding="async" />
          <figcaption>{p.label}</figcaption>
        </figure>)}
      </div>
    </section>

    <section id="parts" className="xray-story" ref={section} style={{ height: `${LAST * SCREENS_PER_STOP * 100 + 100}svh` }} aria-label="Pocket Drum, part by part">
      <div className="xray-stage">
        {mounted
          ? <Suspense fallback={<div className="viewer-loading">Loading the model…</div>}><ExplodedViewer progress={progress} onStop={setStop} /></Suspense>
          : <div className="viewer-loading">Loading the model…</div>}

        <div className="xray-copy" aria-live="polite">
          {COPY.map((c, i) => <article key={i} className={i === stop ? "on" : ""} aria-hidden={i !== stop}>
            <p className="xray-n">{c.n}</p>
            <h2>{c.title}</h2>
            <p className="xray-note">{c.note}</p>
          </article>)}
        </div>

        <nav className="xray-rail" aria-label="Callouts">
          {CALLOUTS.map((c, i) => {
            const at = STOPS.findIndex((s) => s.callout === i);
            return <button key={c.n} type="button" className={callout === i ? "on" : ""} aria-current={callout === i ? "step" : undefined}
              aria-label={`${c.n}. ${c.title}`} onClick={() => goTo(at)}>{String(c.n).padStart(2, "0")}</button>;
          })}
        </nav>

        <p className={`xray-hint ${stop === 0 ? "on" : ""}`}>Scroll<b>↓</b><span>Drag to turn</span></p>
      </div>
    </section>

    <HowItWorks />

    <CircuitSection />

    <section className="closing">
      <h2>Final renders</h2>
    </section>

    <section id="renders" className="renders" aria-label="Final renders">
      <div className="renders-grid">
        {RENDERS.map((r) => <figure key={r.src}>
          <img src={r.src} alt={r.alt} width={r.width} height={r.height} loading="lazy" decoding="async" />
          <figcaption>{r.label}</figcaption>
        </figure>)}
      </div>
    </section>

    <ProcessSection />

    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title">Questions?</h2>
      <div className="questions-image">
        <img src={LINEUP.src} alt={LINEUP.alt} width={LINEUP.width} height={LINEUP.height} loading="lazy" decoding="async" />
        <img className="questions-qr" src="/images/qr.svg" alt="QR code that opens drum.nicholassutin.com" width={29} height={29} loading="lazy" />
        <p className="questions-url"><a href="mailto:drum@nicholassutin.com">drum@nicholassutin.com</a></p>
      </div>
    </section>
  </main>;
}
