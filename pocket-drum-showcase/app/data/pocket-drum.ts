export type ExplodedLayer = {
  /** Name of the parent node in the production GLB. */
  node: string;
  label: string;
  description: string;
  /** Displacement on glTF's Y-up axis, in millimetres. */
  offsetMm: number;
};

export type FeatureHighlight = {
  number: string;
  title: string;
  label: string;
  description: string;
  /** Mesh-name prefixes present in the production GLB. */
  meshPrefixes: readonly string[];
};

export const pocketDrum = {
  modelUrl: "/models/b3-graphite.glb",
  layers: [
    { node: "PD_layer_top", label: "Controls", description: "Knob caps, front screws, and key caps.", offsetMm: 48 },
    { node: "PD_layer_lid", label: "Lid", description: "The panel, lens, and printed enclosure lid.", offsetMm: 34 },
    { node: "PD_layer_front", label: "Interface", description: "Switches, screen, knob pots, and light pipes.", offsetMm: 18 },
    { node: "PD_layer_pcb", label: "PCB", description: "The central circuit board and cutouts.", offsetMm: 0 },
    { node: "PD_layer_back", label: "Electronics", description: "Processor, audio, power, LEDs, and connectors.", offsetMm: -14 },
    { node: "PD_layer_standoffs", label: "Standoffs", description: "Four brass supports between board and tray.", offsetMm: -24 },
    { node: "PD_layer_battery", label: "Battery", description: "The 30 × 35 mm LiPo battery.", offsetMm: -32 },
    { node: "PD_layer_plate", label: "Tray", description: "Lower enclosure tray and rubber feet.", offsetMm: -46 },
  ] satisfies ExplodedLayer[],
} as const;

export const featureHighlights = [
  { number: "01", title: "The screen", label: "OLED panel", description: "The OLED, bezel, glass, and interface surface make the pattern readable from the instrument itself.", meshPrefixes: ["PD_screen_"] },
  { number: "02", title: "The flex route", label: "Display tail", description: "The display tail folds under the screen through the slot—a small route with a large effect on the enclosure and PCB layout.", meshPrefixes: ["PD_ribbon_front", "PD_ribbon_back"] },
  { number: "03", title: "The speaker", label: "Audio output", description: "The speaker frame and magnet sit behind the slotted grille, turning the enclosure into part of the audio system.", meshPrefixes: ["PD_LS1_"] },
  { number: "04", title: "The knobs", label: "Sound controls", description: "Two large rotary controls give the drum machine immediate sound shaping without burying the main interaction in a menu.", meshPrefixes: ["PD_knob_"] },
  { number: "05", title: "Function keys", label: "Mode controls", description: "BPM, pattern, sound, effects, shift, write, and play form the compact command layer above the sequencer.", meshPrefixes: ["PD_key_BPM", "PD_key_FX", "PD_key_Pattern", "PD_key_Play", "PD_key_Shift", "PD_key_Sound", "PD_key_Write", "PD_key_icon_"] },
  { number: "06", title: "Step keys", label: "16-step sequencer", description: "The sixteen numbered keys are the rhythmic grid: each one carries one moment in the loop.", meshPrefixes: ["PD_key_step "] },
  { number: "07", title: "USB-C", label: "Power and data", description: "The USB-C connector is a physical constraint at the edge of the board, not just an icon in a diagram.", meshPrefixes: ["PD_J1_"] },
  { number: "08", title: "Headphone jack", label: "Private output", description: "The 3.5 mm jack gives the instrument a dedicated listening path beside the USB-C port.", meshPrefixes: ["PD_J2_"] },
  { number: "09", title: "Power switch", label: "Hardware control", description: "The slide switch is deliberately mechanical: it makes the device state clear before firmware ever loads.", meshPrefixes: ["PD_SW24_"] },
  { number: "10", title: "Mounting holes", label: "Assembly system", description: "The four mounting points align the lid, board, standoffs, and tray into one repeatable physical stack.", meshPrefixes: ["PD_screw_", "PD_standoff_", "PD_spacer_", "PD_hole_plating"] },
  { number: "11", title: "LiPo battery", label: "Portable power", description: "A 30 × 35 mm LiPo completes the portable concept and sets a real constraint for the clearance underneath the board.", meshPrefixes: ["PD_BT1_"] },
] satisfies readonly FeatureHighlight[];
