import growthMd from "../content/growth.md?raw";
import { sections, statements, type Block, type Section } from "../content/parse";
import reflectionsMd from "../content/reflections.md?raw";
import { IN_PROCESS } from "../data/gallery";

/*
 * Three rubric components, scaffolded for the team to finish in their own
 * words. The text lives in app/content/*.md; the photo slots in
 * app/data/gallery.ts (IN_PROCESS). Anything still marked "status: outline"
 * is drawn as a dashed draft so it's obvious what's left to write.
 */

const REFLECTIONS = sections(reflectionsMd);
const GROWTH = statements(growthMd);

export function InProcessImages() {
  return <section id="in-process" className="p-block" aria-labelledby="in-process-title">
    <header className="p-head">
      <p className="label">Design artifacts</p>
      <h3 id="in-process-title">In process</h3>
    </header>
    <div className="in-process">
      {IN_PROCESS.map((p) => <figure key={p.label} className={p.src ? "" : "slot"}>
        {p.src
          ? <img src={p.src} alt={p.caption} width={p.width} height={p.height} loading="lazy" />
          : <div className="slot-frame"><span className="label">Add a photo</span><code>public/images/in-process/{p.file}</code></div>}
        <figcaption><span className="label">{p.label}</span>{p.caption}</figcaption>
      </figure>)}
    </div>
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
    <div className="reflections">
      {REFLECTIONS.map((r) => <article key={r.title} className={`r-card${r.draft ? " draft" : ""}`}>
        <p className="label r-meta"><b>{r.meta.kind}</b>{r.meta.date}{r.draft ? <i>Outline</i> : null}</p>
        <h4>{r.title}</h4>
        <Body blocks={r.body} />
      </article>)}
    </div>
  </section>;
}

export function GrowthStatements() {
  return <section id="growth" className="p-block" aria-labelledby="growth-title">
    <header className="p-head">
      <p className="label">Engineering growth statement</p>
      <h3 id="growth-title">Growth</h3>
    </header>
    {GROWTH.map((g) => <article key={g.name} className="growth">
      <p className="growth-name">{g.name}</p>
      <div className="growth-parts">{g.parts.map((part) => <Part key={part.title} part={part} />)}</div>
    </article>)}
  </section>;
}

function Part({ part }: { part: Section }) {
  return <section className={`g-part${part.draft ? " draft" : ""}`}>
    <p className="label r-meta">{part.title}{part.draft ? <i>Outline</i> : null}</p>
    <Body blocks={part.body} />
  </section>;
}

function Body({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => b.type === "p"
    ? <p key={i}>{b.text}</p>
    : <ul key={i}>{b.items.map((item) => <li key={item}>{item}</li>)}</ul>)}</>;
}
