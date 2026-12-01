import { useEffect, useRef } from "react";

import { GrowthStatements, InProcessImages, ReflectionEntries } from "./Reflections";
import { ELECTROBOOM, IN_THE_BOARD, LESSONS, SESSIONS, TIMELAPSES, TOOLS, TOTAL_MINUTES, thumbnail, youtube, type Lesson, type Timelapse } from "../data/process";

/*
 * The last section of the page: how we made it. Two looping timelapses, the
 * videos we learned the basics from (ElectroBOOM first), the timeline
 * (experience documentation), then the in-process images, reflection entries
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
    <InProcessImages />
    <ReflectionEntries />
    <GrowthStatements />

    <p className="label page-end">Pocket Drum, ENGR 1000, November 2026</p>
  </section>;
}

/**
 * The timeline, newest first. A fisheye follows the pointer (or, with the
 * pointer elsewhere, the middle of the screen): each entry gets a weight --m
 * from 0 to 1 by how close it is, and the CSS grows and colours it by that.
 */
const FISHEYE = 340;   // pixels: how far the magnification reaches
function History() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = list.current;
    if (!ol || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...ol.children] as HTMLElement[];
    let pointer: number | null = null;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = ol.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const focus = pointer ?? window.innerHeight / 2;
      for (const li of items) {
        const r = li.getBoundingClientRect();
        const d = (r.top + r.height / 2 - focus) / FISHEYE;
        li.style.setProperty("--m", Math.exp(-d * d).toFixed(3));
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const move = (e: PointerEvent) => { pointer = e.clientY; queue(); };
    const leave = () => { pointer = null; queue(); };
    ol.addEventListener("pointermove", move);
    ol.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      ol.removeEventListener("pointermove", move);
      ol.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return <section id="timeline" className="history" aria-labelledby="history-title">
    <p className="label">Experience documentation</p>
    <h3 id="history-title">Timeline</h3>
    <dl className="h-totals">
      <div><dt className="label">Sessions</dt><dd>{SESSIONS.length}</dd></div>
      <div><dt className="label">Hours</dt><dd>{(TOTAL_MINUTES / 60).toFixed(1)}</dd></div>
      <div><dt className="label">Tools</dt><dd>{TOOLS.length}</dd></div>
    </dl>
    <p className="h-tools-all">{TOOLS.map((t) => <span key={t} className="label">{t}</span>)}</p>
    <p className="h-assist label">Claude Code assisted in every session</p>
    <ol ref={list}>
      {SESSIONS.map((m, i) => <li key={m.title} className={[i % 2 ? "left" : "right", i === 0 ? "now" : ""].join(" ").trim()}>
        <span className="pill label">{m.date}</span>
        <span className="stem" aria-hidden="true" />
        <div className="h-text">
          <p className="h-time label">{m.time}{m.minutes ? `, ${m.minutes} min` : ""}</p>
          <p className="h-title">{m.title}</p>
          <p className="h-did">{m.did}</p>
          <p className="h-meta label"><b>Tools</b>{m.tools.join(", ")}</p>
          <p className="h-meta label"><b>Skills</b>{m.skills}</p>
        </div>
        {m.img ? <figure className="h-pic"><img src={m.img} alt={m.alt ?? ""} loading="lazy" referrerPolicy="no-referrer" /></figure> : null}
      </li>)}
    </ol>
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
