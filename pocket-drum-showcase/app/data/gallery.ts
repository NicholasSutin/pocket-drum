/**
 * Pictures on the home page. The files come from ../pocket-drum and are cut
 * and converted by scripts/make-images.py; add a picture there first.
 */

export type Picture = { src: string; alt: string; label: string; width: number; height: number };

/** The first screen: rough work from before the model was settled. */
export const PROCESS: readonly Picture[] = [
  { src: "/images/process/paper-sketch.webp", label: "Paper sketch", width: 1100, height: 759,
    alt: "Pencil drawing of the board from the front and the right side, with eleven numbered callouts" },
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
 * In-process images: the work while it was happening. A slot with no `src` is
 * drawn as an empty frame asking for that photo. To fill one, put the picture in
 * public/images/in-process/ under the name in `file`, then set
 * `src: "/images/in-process/<file>"` and write the caption in your own words.
 */
export type InProcess = { label: string; caption: string; src?: string; file?: string; width?: number; height?: number };

export const IN_PROCESS: readonly InProcess[] = [
  { label: "Paper sketch", src: "/images/process/paper-sketch.webp", width: 1100, height: 759,
    caption: "The board drawn by hand in the notebook, with the eleven numbered callouts the x-ray follows." },
  { label: "Modelling in Blender", src: "/video/timelapse-blender.jpg", width: 1280, height: 800,
    caption: "A frame from the Blender screen recording, mid-way through the model." },
  { label: "Building the site", src: "/video/timelapse-code.jpg", width: 1280, height: 832,
    caption: "A frame from the coding screen recording, the night the site was first built and deployed." },
  { label: "Notebook page", file: "notebook.jpg",
    caption: "A photo of the board overview copied into the engineering notebook." },
  { label: "Team at work", file: "team.jpg",
    caption: "The team working together: a planning session, a call, a whiteboard." },
  { label: "Learning the basics", file: "notes.jpg",
    caption: "Notes taken while watching the circuit-basics videos." },
  { label: "KiCad on screen", file: "kicad.png",
    caption: "A screenshot of KiCad with the parts library or the board open." },
  { label: "Parts research", file: "parts.png",
    caption: "A screenshot from the JLCPCB parts search, checking stock and price." },
  { label: "Checking a fix", file: "fix.png",
    caption: "Before and after one of the revisions, R1 to R10, in your own screenshots." },
];
