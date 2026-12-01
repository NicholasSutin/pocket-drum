/**
 * The process section at the bottom of `/`: timelapses, where we learned the
 * basics, and a short timeline.
 *
 * - Timelapses: made from ../pocket-drum/videos/screen-recordings by
 *   scripts/make-timelapses.sh. Lengths below are the source recordings'.
 * - Videos: the circuit-basics list in ../process.md.
 * - Sessions: the session timeline in ../HANDOFF.md and the file dates.
 */

export type Timelapse = { src: string; poster: string; label: string; note: string; width: number; height: number };

export const TIMELAPSES: readonly Timelapse[] = [
  { src: "/video/timelapse-code.mp4", poster: "/video/timelapse-code.jpg", width: 1280, height: 832,
    label: "Building this site", note: "39 minutes in 41 seconds" },
  { src: "/video/timelapse-blender.mp4", poster: "/video/timelapse-blender.jpg", width: 1280, height: 800,
    label: "Modelling in Blender", note: "Wireframe to finished model, at double speed" },
];

export type Lesson = { id: string; title: string; channel: string; length: string };

/** YouTube videos (process.md, "Circuit basics"). Thumbnails load from YouTube. */
export const ELECTROBOOM: Lesson = { id: "AMXWm_bnsTE", title: "What's a Circuit, Series and Parallel (ElectroBOOM101–005)", channel: "ElectroBOOM", length: "10:45" };
export const LESSONS: readonly Lesson[] = [
  { id: "3KePcASD0NQ", title: "How Electricity Works, for visual learners", channel: "The Engineering Mindset", length: "18:35" },
  { id: "VV6tZ3Aqfuc", title: "DC Series circuits explained", channel: "The Engineering Mindset", length: "11:29" },
];
export const youtube = (id: string) => `https://youtu.be/${id}`;
export const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

/** Where the basics show up on the board. Both are true of the block diagram above. */
export const IN_THE_BOARD: readonly { kind: string; line: string }[] = [
  { kind: "Series", line: "USB-C, charger, battery, switch, regulators: power takes one path, so the switch cuts everything." },
  { kind: "Parallel", line: "The brain, flash, screen and audio chip all hang off the same 3.3 V rail, side by side." },
];

/**
 * Every working session, newest first: the rubric's experience documentation
 * (dates, what happened, tools, skills), from the session timeline in
 * HANDOFF.md and the dates of the files it produced.
 */
export type Session = {
  date: string;
  title: string;
  did: string;
  tools: readonly string[];
  skills: string;
  img?: string;
  alt?: string;
};

export const SESSIONS: readonly Session[] = [
  { date: "Dec 1", title: "Process and timeline",
    did: "The site became one page. Timelapses cut from our screen recordings, the videos we learned from, this log, and frames for our reflections.",
    tools: ["ffmpeg", "React"], skills: "Editing video for the web; documenting as we go" },
  { date: "Dec 1", title: "The circuit, drawn",
    did: "Rough work on the first screen, final renders at the bottom, drag to turn, and the circuit section: footprints exported from KiCad, the block diagram, pin and power budgets.",
    tools: ["kicad-cli", "SVG", "React"], skills: "Turning a parts list into diagrams",
    img: "/images/history/circuit.webp", alt: "The site's block diagram of the circuit" },
  { date: "Dec 1", title: "Part by part",
    did: "The x-ray: scrolling lights up each of the paper sketch's eleven callouts while the rest of the board turns to glass.",
    tools: ["React Three Fiber", "GLSL", "Blender"], skills: "Shaders; scroll-driven 3D",
    img: "/images/history/site.webp", alt: "The site's x-ray: the board with the sketch's eleven numbered callouts" },
  { date: "Dec 1", title: "The site begins",
    did: "A React Router site on Cloudflare Workers: first commit, the 3D model loading, the first deploys. Screen-recorded for the timelapse.",
    tools: ["React Router", "Cloudflare Workers", "Git", "VS Code"], skills: "Web development; deploying",
    img: "/video/timelapse-code.jpg", alt: "A frame of the coding timelapse" },
  { date: "Dec 1", title: "Paper sketch",
    did: "The board drawn by hand in the notebook: front and side views, with eleven numbered callouts.",
    tools: ["Pencil", "Grid paper"], skills: "Sketching to scale; choosing what to call out",
    img: "/images/process/paper-sketch.webp", alt: "Pencil drawing of the board with eleven numbered callouts" },
  { date: "Nov 30", title: "Blue finishes",
    did: "Three blue finishes and six fixed-camera shots planned for videos. The Blender work screen-recorded.",
    tools: ["Blender", "Python"], skills: "Planning camera shots",
    img: "/video/timelapse-blender.jpg", alt: "A frame of the Blender timelapse" },
  { date: "Nov 30", title: "Web animations",
    did: "Three live 3D loops of the board playing a beat: keys press, knobs turn, lights follow, the screen draws.",
    tools: ["three.js", "Headless Chrome"], skills: "Real-time 3D for the web",
    img: "/images/history/animations.webp", alt: "Poster of the hero animation: the board beside the title" },
  { date: "Nov 30", title: "Redrawn for the screen",
    did: "Sketch v0.3 and 3D model v3 for the real panel, its flex tail folding under it (R10). A one-page notebook overview to copy by hand.",
    tools: ["Python", "Blender"], skills: "A cable's length is a design constraint",
    img: "/images/history/screen-redraw.webp", alt: "The top of the board before and after: the assumed screen and the real panel" },
  { date: "Nov 30", title: "Footprint fixes",
    did: "Revisions R4 to R9: three imported footprints failed review and were swapped for KiCad's; a bare glass screen; the speaker drawn from its datasheet.",
    tools: ["KiCad", "build123d"], skills: "Checking imported parts; modelling from datasheets",
    img: "/images/circuit/kicad-front.webp", alt: "KiCad render of the OLED panel and speaker grille" },
  { date: "Nov 30", title: "Into KiCad",
    did: "Checked the plan against the rubric, then set up KiCad: board outline, JLCPCB's rules, 18 parts imported, every footprint run through DRC.",
    tools: ["KiCad", "easyeda2kicad", "LCSC"], skills: "Design rules; DRC",
    img: "/images/circuit/kicad-parts-check.webp", alt: "KiCad render of a test board with one of every footprint" },
  { date: "Nov 30", title: "Circuit basics",
    did: "Three videos on how circuits work, ElectroBOOM's first: what a circuit is, series and parallel, current.",
    tools: ["YouTube"], skills: "Series and parallel circuits",
    img: "https://i.ytimg.com/vi/AMXWm_bnsTE/maxresdefault.jpg", alt: "ElectroBOOM's video thumbnail: What's a circuit" },
  { date: "Nov 29", title: "Four finishes",
    did: "Three more finishes and an enclosure concept, rendered in Cycles. A battery plug clash found and fixed (R3).",
    tools: ["Blender Cycles"], skills: "Colour, material and finish",
    img: "/images/history/finishes-v2.webp", alt: "The four finishes in a row, version 2" },
  { date: "Nov 29", title: "First 3D model",
    did: "Layout B3 built in Blender from the real part sizes: 369 parts, seven layers, four renders.",
    tools: ["Blender", "Python"], skills: "3D modelling from part sizes",
    img: "/images/process/render-v1.webp", alt: "The first Blender render, layers pulled apart" },
  { date: "Nov 29", title: "Layouts to scale",
    did: "Six layouts drawn to scale with a clash check. The knobs moved from 1 mm to 52 mm apart (R2). B3 chosen and every part's position listed for KiCad.",
    tools: ["Python", "SVG"], skills: "Drawing to scale; comparing options",
    img: "/images/process/layout-b3.webp", alt: "Layout B3 drawn on a black board with gold keys" },
  { date: "Nov 29", title: "Parts first",
    did: "Chose the pocket drum. 19 real parts from JLCPCB's stock, about $13 a board. A pin budget, and the LEDs' 5 V problem caught on paper (R1).",
    tools: ["JLCPCB parts library", "Datasheets"], skills: "Choosing parts; reading datasheets" },
  { date: "Nov 29", title: "Mood board",
    did: "Teenage Engineering's exploded views and a 90s drum machine set the look.",
    tools: ["Google Images", "yt-dlp"], skills: "Visual research" },
  { date: "Nov 29", title: "Plan and ideas",
    did: "Read the assignment plan and rubric. Fifteen circuit ideas in two rounds.",
    tools: ["Claude Code"], skills: "Working back from the rubric" },
];

export const TOOLS = [...new Set(SESSIONS.flatMap((s) => s.tools))];

/**
 * Hours log, shown as a table under the timeline. Empty for now: add a row per
 * day as { date: "Nov 29", activity: "Planning and parts", hours: 2.5 }.
 */
export type HoursRow = { date: string; activity: string; hours: number };
export const HOURS: readonly HoursRow[] = [];
