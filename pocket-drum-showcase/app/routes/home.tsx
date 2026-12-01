import { Link } from "react-router";
import { lazy, Suspense } from "react";

import { pocketDrum } from "../data/pocket-drum";
import type { Route } from "./+types/home";

const ExplodedViewer = lazy(() =>
  import("../components/three/ExplodedViewer").then((module) => ({
    default: module.ExplodedViewer,
  })),
);

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pocket Drum — Showcase" },
    {
      name: "description",
      content: "An engineering showcase for the Pocket Drum concept.",
    },
  ];
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">ENGR 1000 · CONCEPT STUDY</p>
          <h1>Pocket Drum</h1>
          <p className="lede">
            A compact, 16-step drum machine designed as a physical product
            concept and engineering record.
          </p>
          <div className="hero-actions">
            <a className="button" href="#inside">
              Explore the assembly
            </a>
            <Link className="text-link" to="/process">
              View the process record
            </Link>
          </div>
        </div>
        <div className="hero-model" aria-label="Pocket Drum 3D model preview">
          <Suspense fallback={<div className="viewer-loading">Loading the 3D assembly…</div>}>
            <ExplodedViewer
              modelUrl={pocketDrum.modelUrl}
              layers={pocketDrum.layers}
            />
          </Suspense>
        </div>
      </section>

      <section className="section" id="inside">
        <p className="eyebrow">INTERACTION SCAFFOLD</p>
        <h2>Rotate it. Explode it. Read the layers.</h2>
        <p className="section-copy">
          The viewer is intentionally isolated as a client-side component so
          future work on controls, callouts, or animation does not disturb the
          page routes or Cloudflare Worker setup.
        </p>
      </section>
    </main>
  );
}
