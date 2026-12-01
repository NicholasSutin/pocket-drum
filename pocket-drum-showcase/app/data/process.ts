/**
 * The process section at the bottom of `/`: timelapses, where we learned the
 * basics, and a short timeline.
 *
 * - Timelapses: made from ../pocket-drum/videos/screen-recordings by
 *   scripts/make-timelapses.sh. Lengths below are the source recordings'.
 * - Videos: the circuit-basics list in ../process.md.
 * - Sessions: what happened is from ../HANDOFF.md; dates follow HOURS below.
 */

export type Timelapse = { src: string; poster: string; label: string; note: string; width: number; height: number };

export const TIMELAPSES: readonly Timelapse[] = [
  { src: "/video/timelapse-code.mp4", poster: "/video/timelapse-code.jpg", width: 1280, height: 832,
    label: "Building this site", note: "" },
  { src: "/video/timelapse-blender.mp4", poster: "/video/timelapse-blender.jpg", width: 1280, height: 800,
    label: "Modelling in Blender", note: "" },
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
 * Every working session, earliest first: the rubric's experience documentation
 * (dates, what happened, tools, skills). Dates follow the hours log (HOURS,
 * below); keep the two in step when either changes.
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
  { date: "Nov 13", title: "Plan and ideas",
    did: "Read the assignment plan and rubric. Fifteen circuit ideas in two rounds.",
    tools: ["Claude Code"], skills: "Working back from the rubric" },
  { date: "Nov 14", title: "Mood board",
    did: "Teenage Engineering's exploded views and a 90s drum machine set the look.",
    tools: ["Google Images", "yt-dlp"], skills: "Visual research" },
  { date: "Nov 15", title: "Parts first",
    did: "Chose the pocket drum. 19 real parts from JLCPCB's stock, about $13 a board. A pin budget, and the LEDs' 5 V problem caught on paper (R1).",
    tools: ["JLCPCB parts library", "Datasheets"], skills: "Choosing parts; reading datasheets" },
  { date: "Nov 16", title: "Paper sketch",
    did: "The first blueprint of the board, drawn by hand in the notebook: front and side views, with eleven numbered callouts.",
    tools: [], skills: "Sketching by hand; choosing what to call out",
    img: "/images/process/paper-sketch.webp", alt: "Hand-drawn board with eleven numbered callouts" },
  { date: "Nov 17", title: "Layouts to scale",
    did: "Six layouts drawn to scale with a clash check. The knobs moved from 1 mm to 52 mm apart (R2). B3 chosen and every part's position listed for KiCad.",
    tools: ["Python", "SVG"], skills: "Drawing to scale; comparing options",
    img: "/images/process/layout-b3.webp", alt: "Layout B3 drawn on a black board with gold keys" },
  { date: "Nov 18", title: "Initial Blender mockup",
    did: "Layout B3 built in Blender from the real part sizes: 369 parts, seven layers, four renders.",
    tools: ["Blender", "Python"], skills: "3D modelling from part sizes",
    img: "/images/process/render-v1.webp", alt: "The first Blender render, layers pulled apart" },
  { date: "Nov 19", title: "Four finishes",
    did: "Three more finishes and an enclosure concept, rendered in Cycles. A battery plug clash found and fixed (R3).",
    tools: ["Blender Cycles"], skills: "Colour, material and finish",
    img: "/images/history/finishes-v2.webp", alt: "The four finishes in a row, version 2" },
  { date: "Nov 20", title: "Circuit basics",
    did: "Three videos on how circuits work, ElectroBOOM's first: what a circuit is, series and parallel, current.",
    tools: ["YouTube"], skills: "Series and parallel circuits",
    img: "https://i.ytimg.com/vi/AMXWm_bnsTE/maxresdefault.jpg", alt: "ElectroBOOM's video thumbnail: What's a circuit" },
  { date: "Nov 21", title: "Into KiCad",
    did: "Checked the plan against the rubric, then set up KiCad: board outline, JLCPCB's rules, 18 parts imported, every footprint run through DRC.",
    tools: ["KiCad", "easyeda2kicad", "LCSC"], skills: "Design rules; DRC",
    img: "/images/circuit/kicad-parts-check.webp", alt: "KiCad render of a test board with one of every footprint" },
  { date: "Nov 22", title: "Footprint fixes",
    did: "Revisions R4 to R9: three imported footprints failed review and were swapped for KiCad's; a bare glass screen; the speaker drawn from its datasheet.",
    tools: ["KiCad", "build123d"], skills: "Checking imported parts; modelling from datasheets",
    img: "/images/circuit/kicad-front.webp", alt: "KiCad render of the OLED panel and speaker grille" },
  { date: "Nov 24", title: "Redrawn for the screen",
    did: "Layout B3 (v0.3) and 3D model v3 redrawn for the real panel, its flex tail folding under it as on the paper sketch (R10). A one-page printed overview of B3 for the notebook.",
    tools: ["Python", "Blender"], skills: "A cable's length is a design constraint",
    img: "/images/history/screen-redraw.webp", alt: "The top of the board before and after: the assumed screen and the real panel" },
  { date: "Nov 25", title: "Web animations",
    did: "Three live 3D loops of the board playing a beat: keys press, knobs turn, lights follow, the screen draws.",
    tools: ["three.js"], skills: "Real-time 3D for the web",
    img: "/images/history/animations.webp", alt: "Poster of the hero animation: the board beside the title" },
  { date: "Nov 26", title: "Blue finishes",
    did: "Three blue finishes and six fixed-camera shots planned for videos. The Blender work screen-recorded.",
    tools: ["Blender", "Python"], skills: "Planning camera shots",
    img: "/video/timelapse-blender.jpg", alt: "A frame of the Blender timelapse" },
  { date: "Nov 27", title: "The site begins",
    did: "A React Router site on Cloudflare Workers: first commit, the 3D model loading, the first deploys. Screen-recorded for the timelapse.",
    tools: ["React Router", "Cloudflare Workers", "Git", "VS Code"], skills: "Web development; deploying",
    img: "/video/timelapse-code.jpg", alt: "A frame of the coding timelapse" },
  { date: "Nov 29", title: "Part by part",
    did: "The x-ray: scrolling lights up each of the paper sketch's eleven callouts while the rest of the board turns to glass.",
    tools: ["React Three Fiber", "GLSL", "Blender"], skills: "Shaders; scroll-driven 3D",
    img: "/images/history/site.webp", alt: "The site's x-ray: the board with the sketch's eleven numbered callouts" },
  { date: "Nov 30", title: "The circuit, drawn",
    did: "Rough work on the first screen, final renders at the bottom, drag to turn, and the circuit section: footprints exported from KiCad, the block diagram, pin and power budgets.",
    tools: ["kicad-cli", "SVG", "React"], skills: "Turning a parts list into diagrams",
    img: "/images/history/circuit.webp", alt: "The site's block diagram of the circuit" },
  { date: "Nov 30", title: "Process and timeline",
    did: "The site became one page. Timelapses cut from our screen recordings, the videos we learned from, this log, and frames for our reflections.",
    tools: ["ffmpeg", "React"], skills: "Editing video for the web; documenting as we go" },
];

export const TOOLS = [...new Set(SESSIONS.flatMap((s) => s.tools))];

/**
 * Hours log: the table at the very bottom of the page. One row per timeline
 * session, with time recorded for the team. The total adds up the entries.
 * Rename, merge or add rows freely; they don't have to match SESSIONS.
 */
export type HoursRow = { date: string; activity: string; hours: number | null };
export const HOURS: readonly HoursRow[] = [
  { date: "Nov 13", activity: "Plan and ideas", hours: 1.5 },
  { date: "Nov 14", activity: "Mood board", hours: 1 },
  { date: "Nov 15", activity: "Parts first", hours: 2 },
  { date: "Nov 16", activity: "Paper sketch", hours: 1 },
  { date: "Nov 17", activity: "Layouts to scale", hours: 2 },
  { date: "Nov 18", activity: "Initial Blender mockup", hours: 2.5 },
  { date: "Nov 19", activity: "Four finishes", hours: 1.5 },
  { date: "Nov 20", activity: "Circuit basics", hours: 1 },
  { date: "Nov 21", activity: "Into KiCad", hours: 2.5 },
  { date: "Nov 22", activity: "Footprint fixes", hours: 2 },
  { date: "Nov 24", activity: "Redrawn for the screen", hours: 2 },
  { date: "Nov 25", activity: "Web animations", hours: 2 },
  { date: "Nov 26", activity: "Blue finishes", hours: 1.5 },
  { date: "Nov 27", activity: "The site begins", hours: 2.5 },
  { date: "Nov 29", activity: "Part by part", hours: 2.5 },
  { date: "Nov 30", activity: "The circuit, drawn", hours: 2 },
  { date: "Nov 30", activity: "Process and timeline", hours: 1.5 },
];
