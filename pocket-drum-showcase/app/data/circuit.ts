/**
 * The circuit section on `/`: how the board is wired and how it was designed.
 *
 * Sources, so the numbers here can be checked:
 * - parts and why each was chosen: ../pocket-drum/parts-list.md
 * - revisions R1–R10: ../pocket-drum/revisions.md
 * - footprints and DRC: ../pocket-drum/kicad/README.md
 * The schematic and PCB routing are not started; the page says so.
 */

import sizes from "./footprints.json";

/* ── Block diagram ──────────────────────────────────────────────── */

export type Block = {
  id: string;
  title: string;
  sub: string;
  x: number; y: number; w: number; h: number;
  /** Part number, LCSC number and one line on why, shown on hover. */
  part: string;
  lcsc: string;
  why: string;
  brain?: boolean;
};

/** Drawn in a 1200 × 600 box: power along the top, signals below. */
export const BLOCKS: readonly Block[] = [
  { id: "usb", title: "USB-C", sub: "5 V in", x: 20, y: 62, w: 140, h: 56, part: "HRO TYPE-C-31-M-12", lcsc: "C165948", why: "Charges the battery, loads firmware and doubles as USB-MIDI." },
  { id: "chg", title: "Charger", sub: "MCP73831", x: 210, y: 62, w: 150, h: 56, part: "MCP73831T-2ACI/OT", lcsc: "C424093", why: "Charges the LiPo at up to 500 mA, set by one resistor." },
  { id: "bat", title: "LiPo", sub: "3.0–4.2 V", x: 410, y: 62, w: 140, h: 56, part: "503035 pouch, JST-PH plug", lcsc: "C295747 (plug)", why: "About 500 mAh, 30 × 35 mm, under the board." },
  { id: "sw", title: "Switch", sub: "MSK12C02", x: 600, y: 62, w: 130, h: 56, part: "SHOU HAN MSK12C02", lcsc: "C431540", why: "Slides on the left edge and cuts the battery." },
  { id: "ldo", title: "3.3 V", sub: "AP2112K", x: 800, y: 22, w: 160, h: 56, part: "AP2112K-3.3TRG1", lcsc: "C51118", why: "600 mA for the brain, flash, screen and audio chip." },
  { id: "boost", title: "5 V boost", sub: "TPS61023", x: 800, y: 102, w: 160, h: 56, part: "TPS61023DRLR", lcsc: "C919459", why: "Holds 5 V for the LEDs and speaker amp as the battery drains (R1)." },

  { id: "usbd", title: "USB data", sub: "USBLC6 guard", x: 60, y: 232, w: 250, h: 50, part: "ST USBLC6-2SC6", lcsc: "C7519", why: "Protects the USB data lines from static." },
  { id: "flash", title: "Flash 16 MB", sub: "W25Q128", x: 60, y: 302, w: 250, h: 50, part: "Winbond W25Q128JVSIQ", lcsc: "C97521", why: "Holds the firmware and drum samples. The RP2350 has no flash of its own." },
  { id: "xtal", title: "Crystal", sub: "12 MHz", x: 60, y: 372, w: 250, h: 50, part: "YXC X322512MSB4SI", lcsc: "C9002", why: "The frequency Raspberry Pi's reference designs use." },
  { id: "keys", title: "23 keys", sub: "5 × 5 matrix, 23 diodes", x: 60, y: 442, w: 250, h: 50, part: "TS-1187A switches, 1N4148W diodes", lcsc: "C318884, C81598", why: "A diode per key, so holding Write and a step reads true." },
  { id: "knobs", title: "2 knobs + battery", sub: "analog in", x: 60, y: 512, w: 250, h: 50, part: "ALPS RK09K1130A6S", lcsc: "C209770", why: "Two 10 kΩ pots and the battery level, read as voltages." },

  { id: "brain", title: "RP2350A", sub: "22 of 30 pins", x: 470, y: 232, w: 220, h: 330, part: "Raspberry Pi RP2350A", lcsc: "C42411118", why: "Floating-point hardware for drum synthesis, 520 KB RAM, 30 I/O pins.", brain: true },

  { id: "screen", title: "Screen", sub: "OLED 128 × 64", x: 830, y: 252, w: 200, h: 50, part: "Newvisio X096-2864KSWPG01-H30", lcsc: "C18723026", why: "A 0.96″ bare glass panel, SSD1315 driver (R8)." },
  { id: "dac", title: "Audio chip", sub: "TLV320DAC3100", x: 830, y: 372, w: 200, h: 50, part: "TI TLV320DAC3100IRHBR", lcsc: "C179677", why: "One chip drives the speaker and the headphones, with volume built in." },
  { id: "shift", title: "Level shift", sub: "3.3 → 5 V", x: 830, y: 492, w: 200, h: 50, part: "TI SN74AHCT1G125DBVR", lcsc: "C7484", why: "Lifts the LED data line to the 5 V the LEDs expect (R1)." },
  { id: "spk", title: "Speaker", sub: "Ø28 mm", x: 1080, y: 338, w: 110, h: 44, part: "INGHAi GSPK2805TN", lcsc: "C530550", why: "8 Ω, 5 mm thin, plays through the slotted grille (R9)." },
  { id: "jack", title: "Jack", sub: "3.5 mm", x: 1080, y: 410, w: 110, h: 44, part: "SHOU HAN PJ-320D", lcsc: "C431535", why: "Headphones, beside the USB-C on the top edge." },
  { id: "leds", title: "16 LEDs", sub: "RGB", x: 1080, y: 495, w: 110, h: 44, part: "OPSCO SK6812MINI-E", lcsc: "C5149201", why: "Mounted upside down, shining through windows in the board (R7)." },
];

export type Wire = { from: string; to: string; d: string; label?: string; lx?: number; ly?: number; power?: boolean };

/** Paths in the same 1200 × 600 box. Power wires are drawn in orange and flow. */
export const WIRES: readonly Wire[] = [
  { from: "usb", to: "chg", d: "M160 90 H210", power: true },
  { from: "chg", to: "bat", d: "M360 90 H410", power: true },
  { from: "bat", to: "sw", d: "M550 90 H600", power: true },
  { from: "sw", to: "ldo", d: "M730 90 H765 V50 H800", power: true },
  { from: "sw", to: "boost", d: "M730 90 H765 V130 H800", power: true },
  { from: "ldo", to: "brain", d: "M960 50 H1190", label: "brain, flash, screen, audio", lx: 1185, ly: 42, power: true },
  { from: "boost", to: "leds", d: "M960 130 H1190", label: "LEDs, speaker amp", lx: 1185, ly: 122, power: true },

  { from: "usb", to: "usbd", d: "M90 118 V232", label: "D+ D−", lx: 98, ly: 210 },
  { from: "usbd", to: "brain", d: "M310 257 H470", label: "USB", lx: 390, ly: 249 },
  { from: "flash", to: "brain", d: "M310 327 H470", label: "QSPI", lx: 390, ly: 319 },
  { from: "xtal", to: "brain", d: "M310 397 H470", label: "clock", lx: 390, ly: 389 },
  { from: "keys", to: "brain", d: "M310 467 H470", label: "10 GPIO", lx: 390, ly: 459 },
  { from: "knobs", to: "brain", d: "M310 537 H470", label: "3 ADC", lx: 390, ly: 529 },
  { from: "brain", to: "screen", d: "M690 277 H830", label: "I2C", lx: 760, ly: 269 },
  { from: "brain", to: "dac", d: "M690 397 H830", label: "I2S + I2C", lx: 760, ly: 389 },
  { from: "brain", to: "shift", d: "M690 517 H830", label: "LED data", lx: 760, ly: 509 },
  { from: "dac", to: "spk", d: "M1030 397 H1055 V360 H1080" },
  { from: "dac", to: "jack", d: "M1030 397 H1055 V432 H1080" },
  { from: "shift", to: "leds", d: "M1030 517 H1080" },
];

/* ── Budgets ────────────────────────────────────────────────────── */

/** The RP2350A's 30 GPIO pins (parts-list.md section 5). */
export const PINS: readonly { job: string; n: number }[] = [
  { job: "Keys", n: 10 },
  { job: "Audio", n: 3 },
  { job: "I2C", n: 2 },
  { job: "Resets", n: 2 },
  { job: "Knobs, battery", n: 3 },
  { job: "LEDs", n: 1 },
  { job: "Charging", n: 1 },
];
export const PIN_TOTAL = 30;

/** A typical single-cell LiPo discharge: charge left (%) → volts. Illustrative, not measured. */
export const LIPO_CURVE: readonly [number, number][] = [
  [100, 4.2], [90, 4.08], [80, 3.98], [70, 3.9], [60, 3.84], [50, 3.79], [40, 3.75],
  [30, 3.71], [20, 3.66], [10, 3.55], [5, 3.42], [0, 3.0],
];
export const LED_MIN_V = 3.7;   // SK6812MINI-E minimum supply
export const BOOST_V = 5;

/* ── Process ────────────────────────────────────────────────────── */

export type Step = { n: string; title: string; date: string; anchor: string; next?: boolean };

export const STEPS: readonly Step[] = [
  { n: "01", title: "Spec", date: "Nov 15", anchor: "c-spec" },
  { n: "02", title: "Real parts", date: "Nov 15", anchor: "c-parts" },
  { n: "03", title: "Block diagram", date: "Nov 15", anchor: "c-wiring" },
  { n: "04", title: "Pin and power budget", date: "Nov 15", anchor: "c-budget" },
  { n: "05", title: "Sketch to scale", date: "Nov 17", anchor: "c-sketch" },
  { n: "06", title: "KiCad check", date: "Nov 21", anchor: "c-kicad" },
  { n: "07", title: "Revise", date: "Nov 15–24", anchor: "c-revise" },
  { n: "08", title: "Schematic and PCB", date: "Next", anchor: "c-next", next: true },
];

/** What the board must do (parts-list.md section 1). */
export const SPEC: readonly { big: string; small: string }[] = [
  { big: "16", small: "step keys, a light under each" },
  { big: "7", small: "function keys" },
  { big: "2", small: "knobs" },
  { big: "128 × 64", small: "OLED screen" },
  { big: "28 mm", small: "speaker, plus a headphone jack" },
  { big: "USB-C", small: "charge, code and MIDI" },
];

export type Revision = { n: number; title: string; area: string; open?: boolean };

/** revisions.md, one line each. `open` = something still to do (🟡). */
export const REVISIONS: readonly Revision[] = [
  { n: 1, title: "LEDs need 5 V: boost and level shifter added", area: "Power" },
  { n: 2, title: "Knobs moved from 1 mm to 52 mm apart", area: "Layout" },
  { n: 3, title: "Battery plug moved 2 mm off the battery", area: "Battery", open: true },
  { n: 4, title: "Locating pegs made unplated", area: "Footprints" },
  { n: 5, title: "USB-C footprint swapped: pads too close", area: "USB-C" },
  { n: 6, title: "Knob footprint swapped: courtyard crossed itself", area: "Knobs" },
  { n: 7, title: "LED footprint swapped: no light window", area: "LEDs" },
  { n: 8, title: "Screen: module to bare glass panel", area: "Screen", open: true },
  { n: 9, title: "Speaker footprint and 3D models drawn", area: "Speaker" },
  { n: 10, title: "Layout B3 and mockup redrawn for the real screen", area: "Layout" },
];

/* ── Parts at true scale ────────────────────────────────────────── */

export type Footprint = { id: keyof typeof sizes; label: string; count: number; w: number; h: number };

const fp = (id: keyof typeof sizes, label: string, count = 1): Footprint => ({ id, label, count, ...sizes[id] });

/** Grouped the way the block diagram is: brain, sound, face, power. */
export const FOOTPRINTS: readonly Footprint[][] = [
  [fp("brain", "RP2350A"), fp("flash", "Flash"), fp("crystal", "Crystal"), fp("dac", "Audio chip"), fp("jack", "Jack"), fp("speaker", "Speaker")],
  [fp("screen", "Screen tail"), fp("key", "Key", 23), fp("diode", "Diode", 23), fp("led", "LED", 16), fp("shifter", "Level shift"), fp("pot", "Knob", 2)],
  [fp("usbc", "USB-C"), fp("esd", "USB guard"), fp("charger", "Charger"), fp("battery", "Battery plug"), fp("switch", "Switch"), fp("ldo", "3.3 V"), fp("boost", "5 V boost")],
];
