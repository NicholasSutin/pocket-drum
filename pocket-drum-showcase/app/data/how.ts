/**
 * "How it works" on `/`, after the x-ray: how you'd use the board and what
 * happens inside when you do, in plain words. Simpler than the circuit
 * section below it, which has the part numbers and the design process.
 * Sources: ../pocket-drum/parts-list.md (sections 1, 2 and 5) and the
 * revisions (R1 for the 5 V boost).
 */

/* ── The playable board ─────────────────────────────────────────── */

export const BPM = 120;
export const STEP_S = 60 / BPM / 4;   // one 16th note: 0.125 s

/** The four drums, in the order SOUND steps through them (same as the animations). */
export const TRACKS = ["Kick", "Snare", "Hat", "Clap"] as const;

/** The beat it starts with: which of the 16 steps each drum hits on (1-based). Clap is left for the visitor. */
export const START: readonly (readonly number[])[] = [
  [1, 5, 9, 13],
  [5, 13],
  [3, 7, 11, 15],
  [],
];

/* ── Diagrams ───────────────────────────────────────────────────── */

export type HowBlock = { id: string; title: string; sub: string; x: number; y: number; w: number; h: number; hot?: boolean };
export type HowWire = { d: string };

/** How it makes a sound, in a 980 × 290 box: keys → brain → audio chip → speaker, memory above the brain. */
export const SOUND_BLOCKS: readonly HowBlock[] = [
  { id: "keys", title: "Keys", sub: "you press a step", x: 20, y: 194, w: 190, h: 76 },
  { id: "brain", title: "Brain", sub: "RP2350A chip", x: 270, y: 194, w: 190, h: 76, hot: true },
  { id: "dac", title: "Audio chip", sub: "numbers to sound", x: 520, y: 194, w: 190, h: 76 },
  { id: "spk", title: "Speaker", sub: "or headphones", x: 770, y: 194, w: 190, h: 76 },
  { id: "mem", title: "Memory", sub: "the drum sounds", x: 270, y: 30, w: 190, h: 76 },
];
export const SOUND_WIRES: readonly HowWire[] = [
  { d: "M210 232 H270" }, { d: "M365 106 V194" }, { d: "M460 232 H520" }, { d: "M710 232 H770" },
];

/** How it's powered, in a 990 × 260 box: in series to the switch, then in parallel to 3.3 V and 5 V. */
export const POWER_BLOCKS: readonly HowBlock[] = [
  { id: "usb", title: "USB-C", sub: "5 V in", x: 20, y: 98, w: 130, h: 64 },
  { id: "chg", title: "Charger", sub: "fills the battery", x: 190, y: 98, w: 170, h: 64 },
  { id: "bat", title: "Battery", sub: "3.0 to 4.2 V", x: 400, y: 98, w: 150, h: 64 },
  { id: "sw", title: "Switch", sub: "on or off", x: 590, y: 98, w: 130, h: 64 },
  { id: "ldo", title: "3.3 V", sub: "chips and screen", x: 790, y: 30, w: 180, h: 64 },
  { id: "boost", title: "5 V boost", sub: "lights and speaker", x: 790, y: 166, w: 180, h: 64, hot: true },
];
export const POWER_WIRES: readonly HowWire[] = [
  { d: "M150 130 H190" }, { d: "M360 130 H400" }, { d: "M550 130 H590" },
  { d: "M720 130 H755 V62 H790" }, { d: "M755 130 V198 H790" },
];

/** The key grid: 5 rows × 5 columns, 23 of the 25 spots used (parts-list.md section 5). */
export const GRID = 5;
export const KEYS = 23;
/** Spots with no key: the last two of the first row. */
export const SPARE = new Set(["0-3", "0-4"]);
