# ENGR 1000 Circuit Project: Handoff Notes

Written 2026-11-30 from the project's Claude Code working sessions (Nov 13 to Nov 30). It holds what was said or decided in that chat but isn't recorded in the other files. For anything already written up, it links to the file instead of repeating it.

**Start here, then read the files in this order:**
1. [ENGR1000 Plan.md](ENGR1000%20Plan.md): the assignment plan, written by the team.
2. [pocket-drum/parts-list.md](pocket-drum/parts-list.md): the spec and parts, plus the design decisions and open questions.
3. [pocket-drum/sketches/layout-notes.md](pocket-drum/sketches/layout-notes.md): the layouts and why B3 Monolith won.
4. [pocket-drum/toolchain.md](pocket-drum/toolchain.md): the tools for the rest of the build.
5. [pocket-drum/3d/README.md](pocket-drum/3d/README.md): the 3D mockup, its four finishes and how to rebuild it.
6. [process.md](process.md): the team's process doc, including learning resources such as the circuit-basics videos.
7. [pocket-drum/revisions.md](pocket-drum/revisions.md): the revision log. Every design change since the first draft, with the reason and what's still open. Add to it whenever something changes.
8. [pocket-drum/animations/README.md](pocket-drum/animations/README.md): the three live 3D animations for the website, how they work and how to open them.
9. [pocket-drum-showcase/README.md](pocket-drum-showcase/README.md): the portfolio site, and how its "part by part" x-ray works.

## Where things stand

**The project:** a pocket drum machine circuit board, inspired by Teenage Engineering's Pocket Operator. Nothing gets built physically. The deliverable is a portfolio website with a 3D exploded view, graded against `ENGR1000_Final_Portfolio_Rubric.docx`.

| Stage | Status | Where |
|---|---|---|
| Spec and real parts (JLCPCB stock and prices) | Done, draft v0.1 | `pocket-drum/parts-list.md` |
| Layout sketches (6 layouts, drawn to scale) | Done. B3 Monolith chosen; at v0.3 since 2026-11-24 (real screen panel) | `pocket-drum/sketches/` |
| Part placement for KiCad | Done | `pocket-drum/sketches/b3-monolith-placement.csv` |
| Toolchain research | Done | `pocket-drum/toolchain.md` |
| 3D mockup, renders and website models | Done. Four finishes, 15 renders, one GLB each; v3 since 2026-11-24 (real screen panel) | `pocket-drum/3d/`, `pocket-drum/renders/` |
| KiCad project setup (board outline, JLCPCB rules, all 19 parts with footprints and 3D models) | Done 2026-11-21 | `pocket-drum/kicad/` (start with its README) |
| Schematic and PCB in KiCad | Not started | `pocket-drum/kicad/` |
| Firmware and Wokwi demo | Not started | |
| Website | In progress. React Router site in `pocket-drum-showcase/`. Its home page opens on the rough sketches and the first render, then the "part by part" x-ray (the paper sketch's 11 callouts, one per scroll), then the circuit and how it was designed, then the final renders, and ends on the process (timelapses, the circuit-basics videos, a timeline). One page; `/process` redirects to it. Done 2026-11-30. Three standalone animations also exist, from 2026-11-25. | `pocket-drum-showcase/` (start with its README), `pocket-drum/animations/` |
| Videos (blue finishes) | Started 2026-11-26. Three blue finishes (Navy, Cobalt, Ice) and six fixed-camera shots are designed, and their frame data is exported. The Blender render script hasn't been written, so no video exists yet. | `pocket-drum/videos/`, `FINISHES` in `pocket-drum/3d/build_mockup.py` |
| Hours log, reflections, growth statement | Scaffolded 2026-11-30: the site's timeline logs every session; reflection and growth-statement outlines wait in `pocket-drum-showcase/app/content/` for the team to rewrite in their own words. | `pocket-drum-showcase/app/content/` |

## What the user wants (preferences shown in the chat)

**Format**
- A portfolio **site with a 3D exploded view**, not a slideshow. The plan left this open; the first message of the chat settled it.
- The presentation must stay under 5 minutes.

**Process**
- Start from realistic, in-stock parts, then work backwards to a rough sketch.

**Choices made**
- The first round of circuit ideas didn't excite the user. They picked the **pocket drum machine** from the second round.
- They preferred **portrait** to landscape, then chose **B3 Monolith** from four sleeker portrait variations.

**Look**
- They like the **Teenage Engineering style of finish**: sleek and minimal, with one accent colour. That led to the Silver and Graphite enclosure concepts.
- They said they liked the original Monolith render and asked for it to be improved, not replaced.

## What the rubric rewards (analysis from the first reply)

**Hours:** the rubric sets no number of hours (checked 2026-11-30). It asks for hours completed, documented by date with what happened in each session and the tools used, and suggests building the portfolio during the Weeks 9–11 homework time. `ENGR1000 Plan.md` sets no target either.

The rubric never grades the circuit itself. All 100 points go to how it's documented:

| Section | Points |
|---|---|
| Design Artifacts | 25 |
| Reflections | 25 |
| Experience Documentation | 20 |
| Growth Statement | 20 |
| Organization | 10 |

**Consequences for the project:**
- **Many artifacts beat complexity.** The best circuit is one whose process produces many artifacts you can caption: sketch, block diagram, schematic, simulation, PCB layout, 3D model, enclosure, exploded view.
- **Show it working without hardware.** It has to work in simulation, since nothing gets built.
- **The exploded view fits.** The rubric names exploded views and CAD screenshots outright.
- **Organization (10 points):** give the site one clearly labelled section for each of the four required components in the plan.
- **Design to a board maker's rules.** Following JLCPCB's rules means the board could really be ordered. That answers the plan's "manufacturable by us?" question and makes a reflection entry.
- **Log hours as you go**, with dates and screenshots. Splitting the work by subsystem (power, chip, case, site) gives each teammate material for the team-interaction reflections.

## Circuit ideas considered

### Round 1 (the user found these unexciting)

1. **Macropad for CAD shortcuts:** a 3×3 grid of keys, a knob, an RP2040 chip and USB-C, with each key running an Onshape command. Best exploded view of the round.
2. **Makerspace air-quality monitor:** an ESP32, an air sensor and an OLED screen. A tie-in to CoCreate's needs.
3. **Two-555 synth (the "Atari Punk Console"):** all analog. It can run live in the browser in Falstad CircuitJS.
4. **LED ring desk clock:** 60 addressable LEDs, a clock chip, and a light sensor for night dimming.
5. **Electronic name badge:** an e-ink or LED display, a LiPo battery and USB-C.

The first reply also suggested **SKiDL**, which writes the circuit as Python code that KiCad imports. It's the one tool from that reply not in `toolchain.md`.

### Round 2, with Google Images search terms

| Idea | Site demo | Search terms |
|---|---|---|
| CubeSat (1U satellite) | Orbit with battery drain and recharge | `1U CubeSat exploded view` · `CubeSat PC104 board stack` · `PocketQube PCB` |
| Model rocket flight computer | Real flight log graphed, parachute moment marked | `model rocket flight computer PCB` · `rocket avionics bay sled` · `rocket avionics exploded view` |
| Guitar pedal | Before and after audio of a real recording | `guitar pedal PCB layout` · `fuzz pedal exploded view` · `boutique guitar pedal enclosure art` |
| **Pocket drum machine (chosen)** | Playable web version of its controls | `pocket operator PCB` · `teenage engineering exploded view` · `DIY pocket synth PCB` |
| Desk companion robot | Screen eyes follow the cursor | `desk robot OLED eyes` · `ESP32 desk robot` · `robot pet exploded view` |
| Muscle-controlled robotic hand (EMG) | Raw signal vs filtered signal, and which finger moves | `EMG armband PCB` · `myoelectric prosthetic hand 3D printed` · `prosthetic arm exploded view` |
| Smart ring (flexible PCB) | Flex board unrolls as it explodes | `smart ring teardown` · `smart ring exploded view` · `flex PCB ring` |
| Nixie tube clock | Glowing-tube product renders | `nixie tube clock` · `nixie clock PCB` · `nixie tube render` |
| Geiger counter | Clicks at an adjustable rate | `DIY Geiger counter PCB` · `Geiger counter teardown` · `Geiger Müller tube` |
| Handheld game console | Playable game in a Wokwi embed | `DIY handheld console PCB` · `ESP32 handheld game console` · `handheld console exploded view` |

Tip from the chat: adding `exploded view`, `teardown` or `PCB render` to any search shows the look the site would recreate.

## Mood board

`mood-board/` holds the user's reference images plus one video downloaded in the chat:

| File | Notes |
|---|---|
| `The Boss DR-550mkII 90s Drum Machine [t14sonA-nIc].mp4` | Downloaded with yt-dlp from <https://www.youtube.com/shorts/t14sonA-nIc>. 15 s, 720 × 1280 (vertical), H.264, about 2 MB. |
| `blueprint.jpg`, `exploded-view.jpg`, `sample-process.jpg`, `te-exploded-view.webp`, `te-rhythm.webp` | Added by the user. Not reviewed in the chat. |

## Session timeline (for the hours log)

These are the project's working sessions, dated to match the site's timeline (section 4 of the team brief). Times are US Eastern (UTC−5, which the file times confirm). They show when the work happened. They aren't anyone's logged hours, so the team should log their own time.

| Date | Time | Work |
|---|---|---|
| Nov 13 | 8:04–8:15 pm | Read the plan and rubric. Two rounds of circuit ideas. |
| Nov 14 | 8:34–8:39 pm | Downloaded the mood board video. Updated yt-dlp, and restored `python3` to 3.14 afterwards. |
| Nov 15 | 10:08–10:15 pm | Chose the pocket drum board. Researched parts on JLCPCB and wrote the parts list. |
| Nov 17 | 10:16–10:24 pm | Script-drawn layout sketches A (landscape) and B (portrait), with a collision check. |
| Nov 17 | 10:25–10:39 pm | Four sleeker portrait variations (B2–B5). Toolchain research. |
| Nov 17 | 10:57–10:59 pm | Chose B3 Monolith. Wrote the KiCad placement CSV. Checked which tools are installed. |
| Nov 18 | 11:01–11:20 pm | First 3D mockup in Blender (v1): 369 parts, 7 layers, 4 renders, GLB. |
| Nov 19 | 11:24 pm–12:18 am | v2: three new finishes, the enclosure concept, Cycles renders (15 images plus the lineup), 4 GLBs. |
| Nov 21 | 9:40–9:48 pm | Reviewed the TODOs against the rubric and picked the next step: a scoped-down KiCad schematic. Checked the KiCad install. |
| Nov 21 | 9:46 pm | KiCad 10.0.8 first opened (installed by the user). |
| Nov 21 | 10:05–10:25 pm | KiCad project set up: board outline from the sketch script, JLCPCB rules, 18 parts imported from LCSC, footprints checked with DRC. |
| Nov 22 | 10:27–10:42 pm | Started the revision log. Swapped the USB-C, pot and LED footprints for KiCad's and realigned their 3D models. Chose a bare OLED panel over the module. |
| Nov 22 | 10:43–10:52 pm | Drew the speaker footprint. Modelled the speaker and OLED panel from datasheet outlines (SVG drawings extruded to STEP) and added the drawings to the revision log. |
| Nov 24 | 10:53–11:16 pm | Redrew layout B3 (v0.3) and rebuilt the 3D mockup (v3) for the real screen panel: smaller glass, 22.5 mm slot, flex tail folding back under the screen. Full renders and GLBs rebuilt. |
| Nov 24 | 11:00–11:06 pm | One-page Letter overview of layout B3 for the paper notebook, in grid and print versions (`pocket-drum/sketches/notebook/`, made by `make_notebook_page.py`). Done in a forked session. |
| Nov 25 | 11:20–11:52 pm | Three live 3D website animations of B3 playing a beat in three.js: a hero loop, a captioned "making a beat" walkthrough and an exploded view. Keys press, knobs turn, LEDs follow the beat, the screen draws live, optional sound. Posters and storyboards made with headless Chrome (`pocket-drum/animations/`). |
| Nov 26 | 11:55 pm–12:22 am | Three blue finishes (Navy, Cobalt, Ice) in `build_mockup.py`. Six fixed-camera video shots designed, with each frame's key, light, knob and screen data, and the audio, exported (`pocket-drum/videos/`). Stopped at the usage limit, before the Blender render script. |
| Nov 29 | 2:10–3:05 am | The site's exploded view rebuilt as a "part by part" x-ray, following the 11 callouts on the paper sketch. The focused part stays solid; the rest turns to fresnel glass with faint feature lines. The camera turns to each part. The grille and flex-slot regions were cut into their own objects (`build_mockup.py --split`). Every stop was screenshotted with headless Chrome (`pocket-drum/screenshots/site-2026-12-01/`). |
| Nov 30 | 6:50–7:05 am | Home page: the first screen now shows the rough work (the paper sketch, three layout studies, the first render) and the bottom shows the final renders. The x-ray's notes are larger and brighter, the finale is called "Back together", the ` · ` separators are gone and the type is down to three styles. |
| Nov 30 | 7:10–7:20 am | The x-ray can be dragged to turn the camera at any point in the scroll; it springs back to the scroll's pose on release. |
| Nov 30 | 7:24–7:40 am | A circuit section on the site's home page: the eight design steps as a flowchart, the 19 KiCad footprints at true scale, an interactive block diagram, the pin and power budgets as charts, the six layouts, the KiCad renders, R1–R10, and what's next. The footprints and a render of the board come straight from KiCad (`pocket-drum-showcase/scripts/make-kicad.py`). |
| Nov 30 | 7:42–7:55 am | The site became one page. The process moved to the bottom of `/`: two looping timelapses made from the screen recordings (coding, 39 min in 41 s; Blender at 2×), the three circuit-basics videos with ElectroBOOM's first, and a timeline of the project. `/process` redirects there. **Check before deploying:** the coding timelapse shows the Cloudflare dashboard and other screen contents (see the showcase README). |
| Nov 30 | 7:56–8:00 am | The process section's timeline redrawn as a centred vertical history: seven milestones newest first, date pills (the newest orange), text alternating sides with a picture opposite. |
| Nov 30 | 8:02–8:15 am | Timeline retitled "One week, one board." and extended to 16 milestones: 4 dashed "Next" ones (undated) and 12 done. It now has a fisheye: the entry nearest the pointer, or the screen's middle, grows and turns from grey to ink and orange. Checked the rubric for recommended hours: there are none (see below). |
| Nov 30 | 8:15–8:21 am | The timeline became the experience log: all 17 working sessions (Nov 13 to Nov 30) with time windows, what was done, tools and skills, plus totals (17 sessions, 9.4 hours of session windows, 27 tools). The undated "Next" items were removed. |
| Nov 30 | 8:21–8:27 am | Experience log restyled: more space between entries, larger pills, lines and pictures, larger text, and three type styles (display titles, body text, one label size). Checked that magnified entries stay inside the page. |
| Nov 30 | 8:28–8:31 am | Timeline retitled "Timeline". Scaffolds added at the bottom of the page for the parts the team must write: in-process image slots (3 filled, 6 waiting for photos), nine reflection outlines in `pocket-drum-showcase/app/content/reflections.md`, and a four-part growth statement outline in `app/content/growth.md`. Outlines show as dashed drafts until marked `status: done`. |

## How the work was checked

These checks make good "how I know it's right" captions for the portfolio.

**Sketch collision checker**
- Before trusting a clean result, we planted clashes on purpose. It caught all three on the first version.
- It also caught the extra cases added later, for rounded corners and parts held in the back plate.
- All six layouts pass with at least 0.4 mm between parts.

**Placement CSV**
- Checked for all 57 parts (24 switches SW1–SW24, 16 LEDs D1–D16) and no duplicate reference labels.

**GLB files**
- Parsed each file's JSON to confirm the layer nodes, mesh counts, animation clips and the embedded screen image.
- Results (v3, rebuilt 2026-11-24): Monolith and Signal have 350 meshes, 7 layers and 6 clips. Silver and Graphite have 420 meshes, 8 layers (including `lid`) and 7 clips. v2 had one mesh fewer each; v3 added the screen tail's neck (`PD_ribbon_back_neck`).
- No GLB has been opened in a web viewer yet.

**Enclosure clearances**
- Working out the lid and tray heights turned up the battery plug sitting 0.2 mm inside the battery, a clash the sketch checker doesn't cover. It's fixed in the 3D model and recorded as decision #8 in `parts-list.md`.
- The plug isn't in the sketch script or the placement CSV yet. If it's added there, use y = 53 mm.

## Render iteration log (material for the reflections)

### v1: EEVEE, driven live in Blender through the MCP

| Problem seen | Fix |
|---|---|
| Black board looked grey and washed out | Lowered the world and light energies; tuned the solder-mask roughness and specular |
| Smoked back plate looked speckled | Changed its transparency mode from dithered to blended |
| OLED glass looked glossy grey | Lowered its specular and coat |
| The letter on each knob cap was hidden by the shaft poking through | Shortened the shaft |
| LEDs washed out | Lowered their emission |
| Top view had glare and long shadows | Key and fill lights only, shadows off |
| Board mesh exported as `PD_board.001` | Rename the mesh after removing the old one |
| GLB has one animation clip per moving layer, not one combined clip | Accepted. The site plays all clips together (three.js `AnimationMixer`) or moves the layer nodes itself |

### v2: Cycles on the GPU, run from the command line

| Problem seen | Fix |
|---|---|
| First preview badly overexposed; aluminium looked like white plastic | Cut all lights by about 1.4 stops |
| Silver's dark keys read mid-grey | Less sheen, darker key colour |
| Orange washed out to salmon (blue to lavender) | Switched the AgX look from "Medium High Contrast" to "Punchy"; deeper orange `#e84a00` |
| Close-up depth of field too shallow at f/5.6 | f/16 |
| Exploded view had a dark band at the top, the unlit back wall of the studio sweep | The sweep now turns to face each camera; the back shot uses a light background instead |
| Black board read charcoal in the top and exploded views | More matte solder mask; the top-view key light moved lower so its reflection misses the camera |

The v1 renders are kept in `pocket-drum/renders/v1/` for before/after.

## This Mac: environment and tool notes

**Machine:** Apple M4, 16 GB. Cycles renders on the Metal GPU plus the CPU, about a minute per full-size shot.

**Installed:**
- Blender 5.2.2 LTS at `/Applications/Blender.app`
- Figma, Notion, VS Code, Node, `uv`

**KiCad 10.0.8** is installed at `/Applications/KiCad/` (added 2026-11-21 by the user from KiCad's official GitHub release; signed by KiCad Services Corporation, notarized, universal binary).
- `kicad-cli` isn't on the PATH. Use `/Applications/KiCad/KiCad.app/Contents/MacOS/kicad-cli`.
- KiCad's own Python (3.9, with the `pcbnew` module) is at `/Applications/KiCad/KiCad.app/Contents/Frameworks/Python.framework/Versions/Current/bin/python3`. `setup_project.py` needs it.
- easyeda2kicad runs through `uvx` with nothing installed. EasyEDA's server returned HTTP 403 after about 19 parts in a row, so import in small batches.

**Not installed:** `wokwi-cli`, ngspice.

**Python:**
- `python3` runs Homebrew's Python 3.14, which holds the user's packages: `pdfplumber`, `pillow` (12.2.0), `cryptography` and about 20 in all.
- Python 3.15 is also installed, as a yt-dlp dependency, and runs as `python3.15`.
- A `brew upgrade` once moved `python3` to 3.15. If it happens again, this puts it back:
  ```bash
  brew unlink python@3.14 && brew link --overwrite python@3.14
  ```

**yt-dlp:**
- Installed with Homebrew, not pip (`pip` isn't on the PATH).
- Update it with `brew upgrade yt-dlp`. It was on 2026.11.23 at the time.

**Blender MCP**
- Needs Blender open with its add-on running.
- `execute_blender_code` only returns data when the code assigns it to a variable named `result`.
- The MCP's command-line tool failed because `BLENDER_PATH` isn't set. Running Blender from the shell with its full path works:
  ```bash
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python build_mockup.py -- ...
  ```
- The open Blender window had `pocket-drum/3d/b3-monolith-mockup.blend` (v2) loaded at the end of the 2026-11-19 session. All four `.blend` files were rebuilt as v3 on 2026-11-24, so reopen them before working in that window.
- Before saving in that window, check it holds the newest file. A stale session saved over a rebuilt file would undo the rebuild.

**Firecrawl (JLCPCB part data)**
- Accessed through the Alexandria provider `jlcpcb-com`, mainly with the capabilities `electronic-components/search_parts` and `electronic-components/get_part`. `suggest_parts` and `list_categories` were also used.
- About 140 credits went on part lookups and about 50 on toolchain research.
- Search quirks:
  - Multi-word keyword searches returned 0 results; short queries work.
  - "SSD1306" matched inductors. The OLED was found with "OLED 0.96".

**Connectors:** the list of what's connected in Claude sessions, and what to add, is in `toolchain.md`. GitHub still needs authorising with `/mcp`.

## Working notes for the next agent

**How the scripts depend on each other**
- `pocket-drum/sketches/make_sketches.py` is the single source of truth for positions:
  ```bash
  cd pocket-drum/sketches && python3 make_sketches.py
  ```
  This redraws the sketches and rewrites the placement CSV.
- `pocket-drum/3d/build_mockup.py` imports `make_sketches.py`, so layout changes flow into the 3D model.
- Finishes are entries in `FINISHES` at the top of `build_mockup.py`. Rebuild commands and options are in the 3D README.

**Rendering workflow**
- Preview first: `--preview --out <scratch folder>` renders at half size in a few seconds.
- Review the previews, then run full renders in the background.
- For review sheets, combining PNGs with Pillow is quicker than opening each image.

**Files to leave alone**
- `pocket-drum/renders/v1/` is the before/after record.
- `ENGR1000 Plan.md` and the rubric belong to the team.

## Open questions and next steps

**Checks against datasheets**
- RK09K pot body height: the modelled 4.5 mm sets the enclosure lid height.
- OLED glass outline.
- Whether the PJ-320D headphone jack has a plug-detect pin, needed for auto-muting the speaker.
- The 1.8 V regulator for the audio chip.
- ALPS thumbwheel status, only if B4 is ever revisited.

**Design questions**
- These are listed in `parts-list.md` sections 4 and 8: the battery seller, piano mode, the number of sounds and patterns, and what drives the website's sound demo.

**Decide with the user**
- Which finish leads the portfolio, or whether to show all four. Monolith and Signal need no extra parts; Silver and Graphite are enclosure concepts.
- Firmware path: Arduino-Pico (runs in Wokwi) or CircuitPython (easier). The comparison is in `toolchain.md`.

**Next build steps**, following the setup order in `toolchain.md`:
1. ~~Install KiCad 10.~~ Done 2026-11-21, and the project is set up in `pocket-drum/kicad/`.
2. ~~Decide the screen.~~ Done 2026-11-22: a bare glass panel (revisions R8). Layout B3 (v0.3) and the mockup (v3) were redrawn for it on 2026-11-24 (R10).
3. ~~Swap in KiCad's footprints where imported ones failed.~~ Done 2026-11-22 (R5–R7). USB-C stays: the user prefers it.
4. Start the schematic from Raspberry Pi's RP2350 hardware guide and Adafruit's TLV320DAC3100 breakout.
5. Place footprints from the placement CSV.

**Tested 2026-11-30:** the site's home page in Chrome at 1440 × 900 (the first screen, every x-ray stop, the rail, dragging the camera, the circuit section and its block diagram, the renders, the timelapses autoplaying, the video links, the /process redirect, type check, production build, frame time). Not tuned for phones.

**Tested 2026-11-25:** the GLBs open in three.js with their materials, and the animations move their parts by name (`pocket-drum/animations/README.md`). Still untested: the GLB's own explode clips (the animations move the layer nodes instead) and the animation sound by ear.

**Quick artifact:** print `layout-b3-monolith.svg` at 100% and do the paper finger test (`layout-notes.md`, next steps).

**Still open from the plan:**
- ~~the presentation script, worked backwards from the rubric to fit 5 minutes~~ Drafted 2026-11-30: `presentation/Pocket-Drum-Presentation.pptx`, 15 short slides (one idea each) for a 4:35 talk (Nick 1:30, CJ 1:35, James 1:30), with four "how it works" slides (making a beat, the sound path, the power path, the key grid), and the run of show and each speaker's lines in the speaker notes. Rebuild with `presentation/build_deck.js` (needs pptxgenjs). James's growth slide (13) is still to fill in.
- the hours log
- the reflections
- the growth statement
