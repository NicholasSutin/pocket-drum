"""Copy the home page's pictures out of ../pocket-drum as cropped WebP files.

    python3 scripts/make-images.py

Writes public/images/process/ (the rough work on the first screen),
public/images/renders/ (the finished renders at the bottom) and
public/images/circuit/ (KiCad renders and part drawings for the circuit
section; the footprints and board render there come from make-kicad.py). The sources are
only read. Needs Pillow. The list of pictures the page shows is in
app/data/gallery.ts; keep the two in step.
"""

from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
SRC = HERE.parent.parent / "pocket-drum"
OUT = HERE.parent / "public" / "images"

# name: (source, crop box (left, top, right, bottom) or None, width to save)
PROCESS = {
    # Hand drawing: title, front view, right side and the callout list.
    "paper-sketch": ("sketches/paper-sketched-mvp.webp", (20, 40, 2108, 1480), 1100),
    # First layout studies (v0.1): just the board, the legends below cut off.
    "layout-a": ("sketches/layout-landscape.png", (15, 132, 1071, 860), 1100),
    "layout-b": ("sketches/layout-portrait.png", (60, 160, 780, 1080), 560),
    "layout-b3": ("sketches/v0.2/layout-b3-monolith.png", (60, 160, 780, 1080), 560),
    # First Blender render, before the finishes and the real screen.
    "render-v1": ("renders/v1/b3-exploded.png", (200, 133, 1600, 1066), 1100),
}

RENDERS = {
    "lineup": ("renders/b3-all-lineup.png", None, 2400),
    "graphite-hero": ("renders/b3-graphite-hero.png", None, 1200),
    "monolith-detail": ("renders/b3-monolith-detail.png", None, 1200),
    "silver-hero": ("renders/b3-silver-hero.png", None, 1200),
    "signal-hero": ("renders/b3-signal-hero.png", None, 1200),
    "graphite-exploded": ("renders/b3-graphite-exploded.png", None, 1200),
    "silver-detail": ("renders/b3-silver-detail.png", None, 1200),
}


# The circuit section: KiCad's 3D renders of the footprint test boards, and the
# drawings of the two parts we modelled ourselves (copied as SVG).
CIRCUIT = {
    "kicad-parts-check": ("kicad/parts-check.png", (150, 170, 1320, 984), 1170),
    "kicad-front": ("sketches/parts/kicad-oled-speaker-front.png", (100, 60, 1376, 784), 1100),
    "kicad-back": ("sketches/parts/kicad-oled-speaker-back.png", (100, 60, 1376, 784), 1100),
}
# The six layout studies, side by side; B3 (v0.3) was chosen.
LAYOUTS = {
    "layout-a": ("sketches/layout-landscape.png", (15, 132, 1071, 860), 700),
    "layout-b": ("sketches/layout-portrait.png", (60, 160, 780, 1080), 500),
    "layout-b2": ("sketches/layout-b2-slim.png", (60, 160, 780, 1170), 500),
    "layout-b3": ("sketches/layout-b3-monolith.png", (60, 160, 780, 1080), 500),
    "layout-b4": ("sketches/layout-b4-edge-wheels.png", (60, 160, 780, 1170), 500),
    "layout-b5": ("sketches/layout-b5-compact.png", (60, 160, 780, 990), 500),
}
# The history timeline: the site itself, from the screenshots of it.
HISTORY = {
    "site": ("screenshots/site-2026-12-01/overview.png", None, 900),
    "circuit": ("screenshots/site-2026-12-01/c-wiring.png", (420, 60, 1440, 620), 900),
    "animations": ("animations/posters/hero.png", None, 900),
    "finishes-v2": ("renders/v2/b3-all-lineup.png", (0, 150, 2400, 1050), 900),
    "screen-redraw": ("sketches/parts/b3-screen-v0.2-vs-v0.3.png", None, 900),
}
CIRCUIT_SVG = ["sketches/parts/oled-panel.svg", "sketches/parts/speaker.svg"]


def save(group: str, items: dict) -> None:
    folder = OUT / group
    folder.mkdir(parents=True, exist_ok=True)
    for name, (source, box, width) in items.items():
        im = Image.open(SRC / source).convert("RGB")
        if box:
            im = im.crop(box)
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        path = folder / f"{name}.webp"
        im.save(path, "WEBP", quality=82, method=6)
        print(f"{path.relative_to(HERE.parent)}  {im.width} x {im.height}  {path.stat().st_size // 1024} KB")


save("process", PROCESS)
save("renders", RENDERS)
save("circuit", CIRCUIT)
save("layouts", LAYOUTS)
save("history", HISTORY)
for source in CIRCUIT_SVG:
    path = OUT / "circuit" / Path(source).name
    path.write_bytes((SRC / source).read_bytes())
    print(f"{path.relative_to(HERE.parent)}  copied")
