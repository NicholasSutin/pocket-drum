import type { Route } from "./+types/process";

const sections = [
  "Experience documentation",
  "Design artifacts",
  "Reflection entries",
  "Engineering growth statement",
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Process Record — Pocket Drum" },
    {
      name: "description",
      content: "The Pocket Drum engineering process record.",
    },
  ];
}

export default function Process() {
  return (
    <main className="process-page">
      <p className="eyebrow">POCKET DRUM · PROCESS RECORD</p>
      <h1>Build the evidence around the object.</h1>
      <p className="lede">
        This route is the home for the work log, design artifacts, reflections,
        and growth statement called for in the portfolio rubric.
      </p>
      <ol className="process-checklist">
        {sections.map((section) => (
          <li key={section}>{section}</li>
        ))}
      </ol>
    </main>
  );
}
