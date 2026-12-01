import { useEffect, useRef } from "react";

import { DesignArtifacts, GrowthStatements, ReflectionEntries } from "./Reflections";
import { ELECTROBOOM, HOURS, IN_THE_BOARD, LESSONS, SESSIONS, TIMELAPSES, TOOLS, thumbnail, youtube, type Lesson, type Timelapse } from "../data/process";

/*
 * The last section of the page: how we made it. Two looping timelapses, the
 * videos we learned the basics from (ElectroBOOM first), the timeline
 * (experience documentation), then the design artifacts index, reflection entries
 * and growth statements (components/Reflections.tsx). Data in
 * app/data/process.ts; the team's own words in app/content/*.md.
 */

export function ProcessSection() {
  return <section id="process" className="process" aria-labelledby="process-title">
    <header className="process-head">
      <p className="eyebrow">Process</p>
      <h2 id="process-title">How we<br /><em>made it.</em></h2>
    </header>

    <div className="timelapses">
      {TIMELAPSES.map((t) => <figure key={t.src}>
        <LoopVideo {...t} />
        <figcaption><span className="label">{t.label}</span>{t.note}</figcaption>
      </figure>)}
    </div>

    <article className="learned">
      <div className="learned-text">
        <p className="label c-n">Where we started</p>
        <h3>We learned circuits from ElectroBOOM.</h3>
        <p>Mehdi Sadaghdar's ElectroBOOM101 series starts from zero: what a circuit is, then series and parallel. Both ideas run all through our board.</p>
        <ul>{IN_THE_BOARD.map((b) => <li key={b.kind}><span className="label">{b.kind}</span>{b.line}</li>)}</ul>
      </div>
      <div className="lessons">
        <Video lesson={ELECTROBOOM} big />
        {LESSONS.map((l) => <Video key={l.id} lesson={l} />)}
      </div>
    </article>

    <History />
    <DesignArtifacts />
    <ReflectionEntries />
    <GrowthStatements />
    <HoursTable />

    <p className="label page-end">Pocket Drum, ENGR 1000 Track 1: GE CoCreate Community Design Fellowship, November 2026</p>
  </section>;
}

/**
 * The timeline, earliest first. One entry at a time is in focus: the one whose
 * middle is nearest the middle of the screen (50vh). It gets the class "on",
 * and the CSS grows it and turns it from grey to ink and orange.
 */
function History() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const items = [...ol.children] as HTMLElement[];
    let current: HTMLElement | null = null;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = ol.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const mid = window.innerHeight / 2;
      let best = items[0], bestD = Infinity;
      for (const li of items) {
        const r = li.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) { bestD = d; best = li; }
      }
      if (best !== current) { current?.classList.remove("on"); best.classList.add("on"); current = best; }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return <section id="timeline" className="history" aria-labelledby="history-title">
    <p className="label">Experience documentation</p>
    <h3 id="history-title">Timeline</h3>
    <dl className="h-totals">
      <div><dt className="label"><a href="#hours">Hours ↓</a></dt><dd>{TOTAL_HOURS}</dd></div>
      <div><dt className="label">Tools</dt><dd>{TOOLS.length}</dd></div>
    </dl>
    <p className="h-tools-all">{TOOLS.map((t) => <span key={t} className="label">{t}</span>)}</p>
    <p className="h-assist label">Claude Code assisted throughout</p>
    <ol ref={list}>
      {SESSIONS.map((m, i) => <li key={m.title} className={[i % 2 ? "left" : "right", i === 0 ? "now" : ""].join(" ").trim()}>
        <span className="pill label">{m.date}</span>
        <span className="stem" aria-hidden="true" />
        <div className="h-text">
          <p className="h-title">{m.title}</p>
          <p className="h-did">{m.did}</p>
          {m.tools.length > 0 && <p className="h-meta label"><b>Tools</b>{m.tools.join(", ")}</p>}
          <p className="h-meta label"><b>Skills</b>{m.skills}</p>
        </div>
        {m.img ? <figure className="h-pic"><img src={m.img} alt={m.alt ?? ""} loading="lazy" referrerPolicy="no-referrer" /></figure> : null}
      </li>)}
    </ol>
  </section>;
}

/**
 * The hours log at the bottom of the page, from HOURS in app/data/process.ts.
 * A row whose hours are still null is drawn with a dashed blank, like the
 * other scaffolds; the count of blanks shows in orange until they're all in.
 */
const TOTAL_HOURS = +HOURS.reduce((a, r) => a + (r.hours ?? 0), 0).toFixed(2);

function HoursTable() {
  const left = HOURS.filter((r) => r.hours == null).length;
  const total = TOTAL_HOURS;
  return <section id="hours" className="p-block" aria-labelledby="hours-title">
    <header className="p-head">
      <p className="label">Time log</p>
      <h3 id="hours-title">Hours</h3>
      {left ? <p className="label draft-count">{left} of {HOURS.length} still blank</p> : null}
    </header>
    <table className="hours" aria-labelledby="hours-title">
      <thead><tr><th scope="col" className="label">Date</th><th scope="col" className="label">Activity</th><th scope="col" className="label">Hours</th></tr></thead>
      <tbody>
        {HOURS.map((r, i) => <tr key={i} className={r.hours == null ? "blank" : undefined}>
          <td className="label">{r.date}</td><td>{r.activity}</td><td>{r.hours ?? ""}</td>
        </tr>)}
      </tbody>
      <tfoot><tr><th scope="row" colSpan={2} className="label">Total</th><td>{left < HOURS.length ? total : ""}</td></tr></tfoot>
    </table>
  </section>;
}

/** A YouTube thumbnail that opens the video. */
function Video({ lesson, big }: { lesson: Lesson; big?: boolean }) {
  return <a className={`yt${big ? " big" : ""}`} href={youtube(lesson.id)} target="_blank" rel="noreferrer">
    <span className="yt-frame">
      <img src={thumbnail(lesson.id)} alt="" width={1280} height={720} loading="lazy" referrerPolicy="no-referrer" />
      <i aria-hidden="true" />
    </span>
    <span className="label">{lesson.channel}, {lesson.length}</span>
    <b>{lesson.title}</b>
  </a>;
}

/** Muted, looping, and only playing while on screen. With reduced motion it waits for a click. */
function LoopVideo({ src, poster, label, width, height }: Timelapse) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;                                  // React doesn't render the attribute; autoplay needs it
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} width={width} height={height} loop muted playsInline preload="metadata" aria-label={`${label}, timelapse`} />;
}
