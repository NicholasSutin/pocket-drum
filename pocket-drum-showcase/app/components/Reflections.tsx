import { useRef, useState, type KeyboardEvent } from "react";

import growthMd from "../content/growth.md?raw";
import { sections, statements, type Block, type Section } from "../content/parse";
import reflectionsMd from "../content/reflections.md?raw";
import { ARTIFACTS } from "../data/gallery";

/*
 * Three rubric components. Design artifacts is an index of every artifact on
 * the page, from ARTIFACTS in app/data/gallery.ts. Reflections and Growth are
 * the team's own words, in app/content/*.md, shown as plain text in
 * one column: a heading per entry, then its paragraphs and lists. Anything
 * still marked "status: outline" gets a small orange "Outline" tag beside its
 * heading so it's obvious what's left to write.
 */

const REFLECTIONS = sections(reflectionsMd);
const GROWTH = statements(growthMd);

export function DesignArtifacts() {
  return <section id="artifacts" className="p-block" aria-labelledby="artifacts-title">
    <header className="p-head">
      <p className="label">Design artifacts</p>
      <h3 id="artifacts-title">Artifacts</h3>
      <p className="p-sub">Everything we made, sorted by kind. Each one links to where it is on the page.</p>
    </header>
    <div className="artifacts">
      {ARTIFACTS.map((k) => <section key={k.kind} aria-label={k.kind}>
        <p className="label a-kind">{k.kind}<i>{k.items.length}</i></p>
        <ul>{k.items.map((a) => <li key={a.title}>
          <a href={a.href}><b>{a.title}</b><span>{a.note}</span><span className="label">{a.where} ↑</span></a>
        </li>)}</ul>
      </section>)}
    </div>
    <p className="label a-none">Nothing was built, so there are no disassembly photos. The exploded views stand in for them.</p>
  </section>;
}

export function ReflectionEntries() {
  const left = REFLECTIONS.filter((r) => r.draft).length;
  return <section id="reflections" className="p-block" aria-labelledby="reflections-title">
    <header className="p-head">
      <p className="label">Reflection entries</p>
      <h3 id="reflections-title">Reflections</h3>
      {left ? <p className="label draft-count">{left} of {REFLECTIONS.length} still in outline</p> : null}
    </header>
    <div className="prose">
      {REFLECTIONS.map((r) => <article key={r.title}>
        <p className="label prose-meta">{[r.meta.kind, r.meta.date].filter(Boolean).join(" · ")}</p>
        <h4>{r.title}<Tag draft={r.draft} /></h4>
        <Body blocks={r.body} />
      </article>)}
    </div>
  </section>;
}

/**
 * One tab per person ("# Name" in growth.md, in file order). Every statement
 * is in the page; the ones not selected are hidden. Arrow keys, Home and End
 * move between tabs. A tab whose statement still has an outline part gets an
 * orange dot.
 */
export function GrowthStatements() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    const n = (i + GROWTH.length) % GROWTH.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: GROWTH.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  };
  const id = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return <section id="growth" className="p-block" aria-labelledby="growth-title">
    <header className="p-head">
      <p className="label">Engineering growth statement</p>
      <h3 id="growth-title">Growth</h3>
    </header>
    <div className="g-tabs" role="tablist" aria-label="Growth statements" onKeyDown={onKey}>
      {GROWTH.map((g, i) => <button key={g.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
        id={`g-tab-${id(g.name)}`} aria-controls={`g-panel-${id(g.name)}`} aria-selected={i === active}
        tabIndex={i === active ? 0 : -1} className="label" onClick={() => setActive(i)}>
        {g.name}
        {g.parts.some((p) => p.draft) ? <i title="Still in outline" aria-hidden="true" /> : null}
      </button>)}
    </div>
    <div className="prose">
      {GROWTH.map((g, i) => <article key={g.name} role="tabpanel" id={`g-panel-${id(g.name)}`}
        aria-labelledby={`g-tab-${id(g.name)}`} hidden={i !== active} tabIndex={0}>
        {g.parts.map((part) => <Part key={part.title} part={part} />)}
      </article>)}
    </div>
  </section>;
}

function Part({ part }: { part: Section }) {
  return <section>
    <h5>{part.title}<Tag draft={part.draft} /></h5>
    <Body blocks={part.body} />
  </section>;
}

/** The orange "Outline" tag beside a heading that's still in outline. */
function Tag({ draft }: { draft: boolean }) {
  return draft ? <span className="label prose-tag">Outline</span> : null;
}

function Body({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => b.type === "p"
    ? <p key={i}>{b.text}</p>
    : <ul key={i}>{b.items.map((item) => <li key={item}>{item}</li>)}</ul>)}</>;
}
