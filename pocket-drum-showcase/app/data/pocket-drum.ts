/**
 * The exploded "part by part" story on the home page.
 *
 * The eleven callouts are the numbered circles on the paper sketch
 * (pocket-drum/sketches/paper-sketched-mvp.webp), in the same order and with
 * the same names. Each one is a set of objects in the GLB, matched by name.
 * three.js turns spaces in names into "_", so "PD_key_step 1" is
 * "PD_key_step_1" here.
 */

export const MODEL_URL = "/models/b3-graphite.glb";

/** How far each layer moves when fully exploded, in mm along the model's up axis.
 *  Same values as EXPLODE_ENCL in pocket-drum/3d/build_mockup.py. */
export const LAYER_OFFSET_MM: Record<string, number> = {
  top: 48, lid: 34, front: 18, pcb: 0, back: -14, standoffs: -24, battery: -32, plate: -46,
};

export type Callout = {
  n: number;
  title: string;
  note: string;
  /** Objects that belong to this callout. */
  match: RegExp;
  /** Where the leader line lands. */
  anchor: string;
};

export const CALLOUTS: readonly Callout[] = [
  { n: 1, title: "Screen", note: "A 0.96″ OLED, 128 × 64, under bare glass", match: /^PD_(screen_|lens$)/, anchor: "PD_screen_glass" },
  { n: 2, title: "Flex slot", note: "The screen's ribbon folds back under it", match: /^PD_(ribbon_|board_slot)/, anchor: "PD_board_slot" },
  { n: 3, title: "Speaker", note: "Ø28 mm, behind a slotted grille", match: /^PD_(LS1_|board_grille|lid_grille)/, anchor: "PD_lid_grille" },
  { n: 4, title: "Knobs", note: "Two 9 mm pots for pitch and decay", match: /^PD_(knob_|pot_)/, anchor: "PD_knob_A" },
  { n: 5, title: "Function keys", note: "Sound, Pattern, BPM, FX, Shift, Write and Play", match: /^PD_(key|sw_act|sw_body|sw_plate)_(Sound|Pattern|BPM|FX|Shift|Write|Play)$|^PD_key_icon_/, anchor: "PD_key_FX" },
  { n: 6, title: "Step keys", note: "Sixteen steps, a light under each", match: /^PD_(key|sw_act|sw_body|sw_plate)_step_\d+$|^PD_(led_body|led_lens|light_pipe)_\d+$/, anchor: "PD_key_step_1" },
  { n: 7, title: "USB-C", note: "Charging, firmware and MIDI", match: /^PD_J1_/, anchor: "PD_J1_usb_c" },
  { n: 8, title: "3.5 mm jack", note: "Headphones, beside the USB-C", match: /^PD_J2_/, anchor: "PD_J2_jack" },
  { n: 9, title: "Power switch", note: "Slides on the left edge", match: /^PD_SW24_/, anchor: "PD_SW24_switch" },
  { n: 10, title: "Mounting holes", note: "Four M2 screws through every layer", match: /^PD_(hole_plating|screw_|standoff_|spacer_|foot_)/, anchor: "PD_screw_front_mounting_hole_3" },
  { n: 11, title: "LiPo", note: "30 × 35 mm pouch under the board", match: /^PD_(BT1_|J3_)/, anchor: "PD_BT1_battery" },
];

export type Stop = {
  /** Index into CALLOUTS, or null for a whole-model view. */
  callout: number | null;
  /** Camera direction from the subject, in model space (y is up out of the keys). */
  dir: readonly [number, number, number];
  /** 0 = assembled, 1 = fully exploded. */
  explode: number;
  /** Multiplies the distance that fits the subject. */
  zoom?: number;
  /** Moves the subject right, as a fraction of the stage width (the text sits left). */
  shift?: number;
};

/** One stop per screen of scrolling: the sketch overview, the eleven callouts, assembled. */
export const STOPS: readonly Stop[] = [
  { callout: null, dir: [0, 1, 0.34], explode: 0, zoom: 1.08, shift: 0.1 },
  { callout: 0, dir: [-0.35, 1, 0.62], explode: 0.55, zoom: 1.25, shift: 0.07 },
  { callout: 1, dir: [-1, 0.3, 0.6], explode: 0.14, zoom: 1.05, shift: 0.06 },
  { callout: 2, dir: [0.6, 0.85, -0.5], explode: 0.65, zoom: 1.15 },
  { callout: 3, dir: [0.1, 0.62, 1], explode: 0.45, zoom: 1.05, shift: 0.08 },
  { callout: 4, dir: [1, 0.8, 0.5], explode: 0.5, zoom: 1.05, shift: 0.06 },
  { callout: 5, dir: [-0.6, 0.95, 0.85], explode: 0.55, zoom: 1.0 },
  { callout: 6, dir: [-0.45, 0.3, -1], explode: 0.35, zoom: 0.82 },
  { callout: 7, dir: [0.45, 0.32, -1], explode: 0.35, zoom: 0.82 },
  { callout: 8, dir: [-1, 0.3, -0.3], explode: 0.35, zoom: 0.8 },
  { callout: 9, dir: [0.8, 0.5, 0.85], explode: 1, zoom: 0.92 },
  { callout: 10, dir: [0.5, -0.8, 0.7], explode: 0.75, zoom: 1.25 },
  { callout: null, dir: [0.55, 0.72, 0.95], explode: 0, zoom: 1.0, shift: 0.1 },
];
