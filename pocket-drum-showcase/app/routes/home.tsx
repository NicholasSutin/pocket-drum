import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { featureHighlights, pocketDrum } from "../data/pocket-drum";
import type { Route } from "./+types/home";

const ExplodedViewer = lazy(() => import("../components/three/ExplodedViewer").then((module) => ({ default: module.ExplodedViewer })));

export function meta({}: Route.MetaArgs) {
  return [{ title: "Pocket Drum — Showcase" }, { name: "description", content: "A scroll-led engineering showcase for the Pocket Drum concept." }];
}

function useActiveChapter() {
  const [active, setActive] = useState(0);
  const nodes = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const center = window.innerHeight / 2;
      let closest = 0;
      let distance = Number.POSITIVE_INFINITY;
      nodes.current.forEach((node, index) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const nextDistance = Math.abs(rect.top + rect.height / 2 - center);
        if (nextDistance < distance) { closest = index; distance = nextDistance; }
      });
      setActive(closest);
    };
    const requestMeasure = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    requestMeasure();
    window.addEventListener("scroll", requestMeasure, { passive: true });
    window.addEventListener("resize", requestMeasure);
    return () => { window.removeEventListener("scroll", requestMeasure); window.removeEventListener("resize", requestMeasure); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  return { active, nodes };
}

export default function Home() {
  const { active, nodes } = useActiveChapter();
  return <main className="showcase">
    <section className="opening">
      <p className="eyebrow">ENGR 1000 · CIRCUIT CONCEPT</p>
      <h1>Pocket<br /><em>Drum</em></h1>
      <p>A 16-step drum machine explored from the outside in.</p>
      <span className="scroll-cue">SCROLL TO DISASSEMBLE <b>↓</b></span>
    </section>

    <section className="assembly-story" aria-label="Pocket Drum exploded assembly story">
      <div className="story-model" aria-label="Pocket Drum model changes as the story scrolls">
        <div className="story-readout"><span>{featureHighlights[active].number}</span><span>/ {String(featureHighlights.length).padStart(2, "0")}</span></div>
        <Suspense fallback={<div className="viewer-loading">Loading the assembly…</div>}><ExplodedViewer modelUrl={pocketDrum.modelUrl} activeFeature={featureHighlights[active]} /></Suspense>
        <p className="model-note">SCROLL-DRIVEN COMPONENT INSPECTION</p>
      </div>
      <div className="story-chapters">
        {featureHighlights.map((feature, index) => <article className={`story-chapter ${active === index ? "is-active" : ""}`} data-chapter={index} key={feature.number} ref={(node) => { nodes.current[index] = node; }}>
          <p className="chapter-number">{feature.number} <span>{feature.label}</span></p><h2>{feature.title}</h2><p>{feature.description}</p>
        </article>)}
      </div>
    </section>

    <section className="closing">
      <p className="eyebrow">A CONCEPT, ACCOUNTED FOR</p>
      <h2>From rhythm<br />to <em>record.</em></h2>
      <p>The Pocket Drum is not presented as a finished prototype. It is a documented engineering concept: scaled sketches, actual components, placement checks, enclosure studies, and an assembly model all point to the same object.</p>
      <span>POCKET DRUM · NOVEMBER 2026</span>
    </section>
  </main>;
}
