"""KiCad pictures for the circuit section on `/`.

    python3 scripts/make-kicad.py

1. The board's 19 footprints, as gold pads (below).
2. A 3D render of the board as it stands in KiCad: outline, mounting holes and
   stackup colours, nothing placed or routed yet. Written to
   public/images/circuit/kicad-board.webp with a transparent background.

kicad-cli exports each footprint in ../pocket-drum/kicad/lib/pocket-drum.pretty
(plus KiCad's own step LED) to SVG: copper pads, drill holes and board cut-outs.
This script crops each one to its drawing, recolours it (gold pads like the
board's ENIG finish, holes in the background colour) and writes
public/images/circuit/fp/<name>.svg, plus app/data/footprints.json with each
drawing's size in mm, so the page can draw them all at the same scale.
"""

import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
KICAD = SITE.parent / "pocket-drum" / "kicad"
CLI = "/Applications/KiCad/KiCad.app/Contents/MacOS/kicad-cli"
KICAD_LED = "/Applications/KiCad/KiCad.app/Contents/SharedSupport/footprints/LED_SMD.pretty"
OUT = SITE / "public" / "images" / "circuit" / "fp"
SIZES = SITE / "app" / "data" / "footprints.json"

# Footprint file (without .kicad_mod) → short name used on the page.
NAMES = {
    "QFN-60_L7.0-W7.0-P0.40-TL-EP3.4": "brain",
    "SOIC-8_L5.3-W5.3-P1.27-LS8.0-BL": "flash",
    "CRYSTAL-SMD_4P-L3.2-W2.5-BL": "crystal",
    "LFCSP-32_L5.0-W5.0-P0.50-BL-EP": "dac",
    "Speaker_GSPK2805TN_D28mm": "speaker",
    "AUDIO-SMD_PJ-320D-1": "jack",
    "OLED-SMD_X096-2864KSWPG01-H30": "screen",
    "SW-SMD_4P-L5.1-W5.1-P3.70-LS6.5-TL_H1.5": "key",
    "SOD-123F_L2.7-W1.6-LS3.8-RD": "diode",
    "LED_SK6812MINI-E_3.2x2.8mm_P1.5mm_ReverseMount": "led",
    "SOT-23-5_L3.0-W1.7-P0.95-LS2.8-BR": "shifter",
    "SOT-23-5_L3.0-W1.7-P0.95-LS2.8-BL": "charger",
    "SOT-25-5_L2.9-W1.6-P0.95-LS2.8-BL": "ldo",
    "SOT-23-6_L2.9-W1.6-P0.95-LS2.8-BL": "esd",
    "SOT-563_L1.6-W1.2-P0.50-LS1.6-BR": "boost",
    "Potentiometer_Alps_RK09K_Single_Vertical": "pot",
    "USB_C_Receptacle_HRO_TYPE-C-31-M-12": "usbc",
    "SW-TH_MSK12C02": "switch",
    "CONN-SMD_P2.00_S2B-PH-SM4-TB-LF-SN": "battery",
}

# KiCad's default layer colours in the export → ours.
COLOURS = {
    "#C83434": "#d4a54e",   # front copper → gold
    "#4D7FC4": "#d4a54e",   # back copper (through-hole pads) → gold
    "#D0D2CD": "#6f6e69",   # board cut-outs → grey line
    "#FFFFFF": "#141414",   # drill holes → the card's background
    "#000000": "#3a3934",   # slots cut through the board (the speaker grille) → dark grey
}
LAYERS = "F.Cu,B.Cu,Edge.Cuts"
NUM = re.compile(r"-?\d+(?:\.\d+)?")


def export(tmp: Path) -> None:
    run = lambda *a: subprocess.run([CLI, "fp", "export", "svg", "-o", str(tmp), "--layers", LAYERS, *a],
                                    check=True, capture_output=True)
    run(str(KICAD / "lib" / "pocket-drum.pretty"))
    run("--fp", "LED_SK6812MINI-E_3.2x2.8mm_P1.5mm_ReverseMount", KICAD_LED)


def bbox(svg: str) -> tuple[float, float, float, float]:
    """The drawing's extent. Paths use M, L, A and Z; oval pads are thick strokes."""
    xs, ys = [], []
    for d in re.findall(r'\sd="([^"]*)"', svg):
        for cmd, args in re.findall(r"([MLAZ])([^MLAZ]*)", d):
            nums = [float(n) for n in NUM.findall(args)]
            if cmd == "A":                     # rx ry rotation large-arc sweep x y: keep the end point
                nums = [v for k in range(0, len(nums), 7) for v in nums[k + 5:k + 7]]
            xs += nums[0::2]; ys += nums[1::2]
    for cx, cy, r in re.findall(r'<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"', svg):
        xs += [float(cx) - float(r), float(cx) + float(r)]; ys += [float(cy) - float(r), float(cy) + float(r)]
    pad = 0.3 + max([float(w) for w in re.findall(r"stroke-width:([\d.]+)", svg)] + [0]) / 2
    return min(xs) - pad, min(ys) - pad, max(xs) - min(xs) + 2 * pad, max(ys) - min(ys) + 2 * pad


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    sizes = {}
    with tempfile.TemporaryDirectory() as tmp:
        export(Path(tmp))
        for src, name in NAMES.items():
            svg = (Path(tmp) / f"{src}.svg").read_text()
            x, y, w, h = bbox(svg)
            svg = re.sub(r"<title>.*?</title>|<desc>.*?</desc>", "", svg, flags=re.S)
            svg = re.sub(r'width="[^"]*mm" height="[^"]*mm" viewBox="[^"]*"',
                         f'width="{w:.3f}mm" height="{h:.3f}mm" viewBox="{x:.3f} {y:.3f} {w:.3f} {h:.3f}"', svg, count=1)
            for old, new in COLOURS.items():
                svg = re.sub(old, new, svg, flags=re.I)
            (OUT / f"{name}.svg").write_text(svg)
            sizes[name] = {"w": round(w, 2), "h": round(h, 2)}
            print(f"{name:8s} {w:6.2f} x {h:6.2f} mm  {src}")
    SIZES.write_text(json.dumps(sizes, indent=2) + "\n")
    print(f"wrote {SIZES.relative_to(SITE)}")
    render_board()


def render_board() -> None:
    from PIL import Image                      # Pillow, only needed here
    out = OUT.parent / "kicad-board.webp"
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "board.png"
        subprocess.run([CLI, "pcb", "render", "-o", str(png), "--width", "1200", "--height", "1000", "--side", "top",
                        "--background", "transparent", "--quality", "high", "--use-board-stackup-colors",
                        "--perspective", "--rotate", "-38,0,24", "--zoom", "0.72", str(KICAD / "pocket-drum.kicad_pcb")],
                       check=True, capture_output=True)
        im = Image.open(png)
        x0, y0, x1, y1 = im.getbbox()
        im.crop((x0 - 20, y0 - 20, x1 + 20, y1 + 20)).save(out, "WEBP", quality=85, method=6)
    print(f"{out.relative_to(SITE)}  {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if not shutil.which(CLI) and not Path(CLI).exists():
        raise SystemExit(f"kicad-cli not found at {CLI}")
    main()
