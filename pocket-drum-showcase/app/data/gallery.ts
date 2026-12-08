/**
 * Pictures on the home page. The files come from ../pocket-drum and are cut
 * and converted by scripts/make-images.py; add a picture there first.
 */

export type Picture = { src: string; alt: string; label: string; width: number; height: number };

/** The first screen: rough work from before the model was settled. */
export const PROCESS: readonly Picture[] = [
  { src: "/images/process/paper-sketch.webp", label: "Paper sketch", width: 1100, height: 759,
    alt: "Hand-drawn board from the front and the right side, with eleven numbered callouts" },
  { src: "/images/process/layout-b.webp", label: "Layout B", width: 560, height: 716,
    alt: "Early portrait layout drawing: screen and speaker on top, knobs, then a four by four grid of keys" },
  { src: "/images/process/layout-b3.webp", label: "Layout B3", width: 560, height: 716,
    alt: "The portrait layout redrawn on a black board with gold keys" },
  { src: "/images/process/layout-a.webp", label: "Layout A", width: 1056, height: 728,
    alt: "Early landscape layout drawing with the speaker on the left and the keys on the right" },
  { src: "/images/process/render-v1.webp", label: "First render", width: 1100, height: 733,
    alt: "First 3D render of the board's layers pulled apart, before the finishes were chosen" },
];

/** The bottom of the page: finished renders. The first one runs full width. */
export const RENDERS: readonly Picture[] = [
  { src: "/images/renders/lineup.webp", label: "Four finishes", width: 2400, height: 1200,
    alt: "The Pocket Drum in four finishes side by side: monolith, signal, silver and graphite" },
  { src: "/images/renders/graphite-hero.webp", label: "Graphite", width: 1200, height: 900,
    alt: "Graphite Pocket Drum at an angle, with white keys and an orange knob" },
  { src: "/images/renders/monolith-detail.webp", label: "Monolith", width: 1200, height: 900,
    alt: "Close-up of the monolith finish: a metal knob beside the screen and gold keys" },
  { src: "/images/renders/silver-hero.webp", label: "Silver", width: 1200, height: 900,
    alt: "Silver Pocket Drum with grey keys, an orange knob and a white knob" },
  { src: "/images/renders/signal-hero.webp", label: "Signal", width: 1200, height: 900,
    alt: "Signal finish: a white board with an orange knob and a blue knob" },
  { src: "/images/renders/graphite-exploded.webp", label: "Graphite, exploded", width: 1200, height: 900,
    alt: "Graphite Pocket Drum with its layers pulled apart: keys, board, standoffs and back tray" },
  { src: "/images/renders/silver-detail.webp", label: "Silver, close", width: 1200, height: 900,
    alt: "Close-up of the silver finish: the orange knob and the grey keys" },
];

/**
 * Design artifacts: an index of every artifact on the page, sorted into the
 * rubric's kinds (sketches, CAD or model screenshots, exploded views, process
 * diagrams, video, notes). Each entry links to where the artifact is. Add one
 * here whenever a new artifact goes on the page.
 */
export type Artifact = { title: string; note: string; href: string; where: string };
export type ArtifactKind = { kind: string; items: readonly Artifact[] };

export const ARTIFACTS: readonly ArtifactKind[] = [
  { kind: "Sketches", items: [
    { title: "Paper sketch", href: "#start", where: "First screen",
      note: "The board drawn by hand, with the eleven numbered callouts the x-ray follows." },
    { title: "Six layouts to scale", href: "#c-sketch", where: "Circuit, step 05",
      note: "Drawn from the parts' real sizes and checked for clashes. B3 won; A and B had the knobs 1 mm apart (R2)." },
    { title: "Two parts drawn from datasheets", href: "#c-kicad", where: "Circuit, step 06",
      note: "The screen panel and the speaker had no CAD data, so we drew them from their datasheets." },
  ] },
  { kind: "CAD and model screenshots", items: [
    { title: "First render", href: "#start", where: "First screen",
      note: "The first Blender model, its layers pulled apart, before the finishes were chosen." },
    { title: "19 footprints at true scale", href: "#c-parts", where: "Circuit, step 02",
      note: "Every part's copper pads, exported from KiCad at the same scale." },
    { title: "KiCad test board", href: "#c-kicad", where: "Circuit, step 06",
      note: "One of every footprint, run through JLCPCB's design rules, with the screen and speaker in 3D." },
    { title: "The board in KiCad", href: "#c-board", where: "Circuit, step 08",
      note: "The 75 × 106 mm board with its four layers and mounting holes, on JLCPCB's rules." },
    { title: "Four finishes", href: "#renders", where: "Final renders",
      note: "Renders of the finished design from Blender: Monolith, Signal, Silver and Graphite." },
  ] },
  { kind: "Exploded views", items: [
    { title: "Part by part", href: "#parts", where: "Part by part",
      note: "The 3D model taken apart one callout at a time. The part in focus stays solid; the rest turns to glass. Drag to turn it." },
    { title: "Exploded render", href: "#renders", where: "Final renders",
      note: "The Graphite finish with every layer pulled apart." },
  ] },
  { kind: "Process diagrams", items: [
    { title: "How it works", href: "#how", where: "How it works",
      note: "Making a beat (playable), the sound path, the power path and the key grid." },
    { title: "Eight design steps", href: "#circuit", where: "Circuit",
      note: "How the circuit was designed, as a flowchart, with the revision loop." },
    { title: "Block diagram", href: "#c-wiring", where: "Circuit, step 03",
      note: "Every part and how it connects. Point at a block for its part number and why we picked it." },
    { title: "Pin and power budgets", href: "#c-budget", where: "Circuit, step 04",
      note: "22 of the chip's 30 pins in use, and why the lights need the 5 V boost." },
  ] },
  { kind: "Video", items: [
    { title: "Two timelapses", href: "#process", where: "Process",
      note: "Building this site, and modelling the board in Blender." },
  ] },
  { kind: "Notes", items: [
    { title: "The spec", href: "#c-spec", where: "Circuit, step 01",
      note: "What the board must do, written before any part was picked." },
    { title: "Ten revisions", href: "#c-revise", where: "Circuit, step 07",
      note: "R1 to R10: each problem caught on paper or in KiCad, and what we changed." },
  ] },
];
