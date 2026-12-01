export type ExplodedLayer = {
  /** Name of the parent node in the production GLB. */
  node: string;
  label: string;
  description: string;
  /** Displacement on glTF's Y-up axis, in millimetres. */
  offsetMm: number;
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
