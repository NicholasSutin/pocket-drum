# Pocket Drum Showcase

Cloudflare Workers + React Router scaffold for the Pocket Drum engineering showcase. It establishes the deployment shape, page boundaries, and 3D contract without filling in the finished portfolio site.

## Commands

```bash
npm run dev
npm run typecheck
npm run build
npm run deploy
```

## Routes

| URL | Purpose |
| --- | --- |
| `/` | The whole site, one page: rough sketches and the first render (`#start`), the "part by part" x-ray (`#parts`), how it works (`#how`), the circuit (`#circuit`), the final renders (`#renders`), then the process (`#process`), which holds the rubric's four parts. |

**The header** has two groups of links (`app/root.tsx`): the project (How it works, Parts, Circuit, Renders), then, after a rule, the portfolio's four required parts (Experience `#timeline`, Artifacts `#artifacts`, Reflections `#reflections`, Growth `#growth`), so a grader finds each from the top of the page. On screens under 900 px the two groups sit on two lines under the wordmark.

**The track:** the opening line says "ENGR 1000, Track 1", and the line at the bottom of the page gives the track's full name (GE CoCreate Community Design Fellowship).
| `/process` | Redirects to `/#process`, for old links. |

## Part by part (the x-ray on `/`)

A sticky, scroll-driven 3D section. It walks through the eleven numbered callouts on the paper sketch (`../pocket-drum/sketches/paper-sketched-mvp.webp`), one screen of scrolling each, between a sketch-style overview and the assembled board.

![Each stop of the x-ray](../pocket-drum/screenshots/site-2026-12-01/contact-sheet.png)

- **Focus:** the callout's parts keep their real materials, with a thin warm rim so dark parts still stand out.
- **Everything else turns to glass:** a fresnel shader (edges glow, faces seen straight on almost vanish), a faint thin-film colour shift and a slow noise flow through it, plus feature lines at 32°. Not the triangle wireframe: that drew every diagonal.
- **The camera swings round** to face each part (the USB-C and jack from the top edge, the LiPo from underneath), and the layers spread apart by a different amount at each stop.
- **Orange numbered circles** like the sketch's point at each part. The overview shows all eleven around the board's outline.
- The rail on the right jumps to any callout.
- **Drag to turn:** hold and drag anywhere on the model to swing the camera round it, at any stop or mid-scroll. Let go and a spring brings it back to the scroll's pose in about half a second. The tilt stops just short of straight down or up, so the view can't flip. On a touchscreen, vertical swipes still scroll the page.

| File | Job |
| --- | --- |
| `app/data/pocket-drum.ts` | The eleven callouts (title, one-line note, which GLB objects, where the leader lands) and the thirteen stops (camera direction, explode amount, zoom). Edit the story here. |
| `app/components/three/ExplodedViewer.tsx` | Loads the GLB, sorts every object into its callout, builds the glass copies and feature lines, and moves the camera, layers and callouts from the scroll position. |
| `app/components/three/ghostMaterial.ts` | The glass shader and the focus rim. |
| `app/routes/home.tsx` | The tall section with the sticky stage, the text for each stop and the rail. Scroll position is kept in a ref, so React doesn't re-render while scrolling. |
| `scripts/capture-stops.mjs` | Screenshots the first screen, every stop and the renders with an automated browser (dev server running): `node scripts/capture-stops.mjs <out-dir>`. |

**The model:** `public/models/b3-graphite.glb` is built with `build_mockup.py --split`, which cuts three regions into their own objects so they can be lit up alone: the speaker grille in the lid (`PD_lid_grille`) and in the board (`PD_board_grille`), and the board around the flex slot (`PD_board_slot`). The shape doesn't change. Rebuild it with:

```bash
cd ../pocket-drum/3d && /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python build_mockup.py -- --finish graphite --split --glb --glb-out ../../pocket-drum-showcase/public/models/b3-graphite.glb
```

Layer nodes (`PD_layer_*`) move by the offsets in `LAYER_OFFSET_MM`, the same as `EXPLODE_ENCL` in `build_mockup.py`. three.js turns spaces in names into `_`, so the callout patterns use `PD_key_step_1`, not `PD_key_step 1`.

**Speed** at 1440 × 900, 2× pixels, on an M4: 0.6 to 2.5 ms a frame on a close-up and 1.3 ms on the overview. The glass and lines are merged into one mesh per callout per layer. Drawing stops while the section is off screen.

**Built for desktop.** It works on a phone, but the x-ray's layout wasn't tuned for one. The rest of the page was checked at 390 px wide on 2026-11-30: nothing runs off the side.

## Pictures on `/`

![The first screen: the paper sketch, three layout studies and the first render](../pocket-drum/screenshots/site-2026-12-01/opening.png)

- **First screen:** the work from before the model was settled, beside the title. The paper sketch, layouts A, B and B3 (v0.1 and v0.2) and the first Blender render (v1).
- **Bottom:** the final renders. The four finishes side by side, then six single shots.

| File | Job |
| --- | --- |
| `app/data/gallery.ts` | Which pictures show, in order, with their labels and alt text. |
| `scripts/make-images.py` | Crops and converts them from `../pocket-drum` into `public/images/` as WebP (about 400 KB for all twelve): `python3 scripts/make-images.py`. The sources are only read. |

**Type:** three styles only, set at the top of `app/app.css`. Display is Inter 600 (headings), body is Inter 400 (paragraphs and the x-ray notes) and label is mono 600 in small capitals (everything small).

## How it works (on `/`, after the x-ray)

The board in plain words, before the circuit section's detail: how you'd use it, and what happens inside when you do. Four panels in the circuit section's layout (`Panel` from `CircuitSection.tsx`):

| Panel | What it shows |
| --- | --- |
| 01 Make a beat | The board's face, flat and playable: SOUND picks a drum (kick, snare, hat, clap), the 16 step keys set its hits (orange light), PLAY loops the steps at 120 BPM (white light = playhead) with sound. Numbered markers 1 to 3 tie the keys to the three steps beside it. The knobs and other keys are drawn but do nothing. It stops when it scrolls off screen. |
| 02 The sound path | Keys → brain → audio chip → speaker, with the memory chip feeding the brain. |
| 03 The power path | USB-C → charger → battery → switch in series, then 3.3 V and the 5 V boost in parallel, and why the boost exists (R1), linking to the battery curve. |
| 04 The key grid | 23 keys on a 5 × 5 grid read with 10 pins. The brain's row scan runs slowed down (orange row); a held key's column answers when its row is on. Click a key to hold it. Still with reduced motion. |

| File | Job |
| --- | --- |
| `app/data/how.ts` | The starting beat, the tempo, and the blocks and wires of the two diagrams. |
| `app/components/how/HowItWorks.tsx` | The section, the two diagrams and the key grid. |
| `app/components/how/BeatDemo.tsx` | The playable board. Steps are scheduled 120 ms ahead on the audio clock, so the beat stays steady. |
| `app/components/how/drumSynth.ts` | The four drum sounds in Web Audio, the same as `../pocket-drum/animations/js/synth.js`. A stand-in for the firmware's sound engine, and the page says so. |

The diagrams are wide. Under 700 px they keep a 600 px width and scroll sideways, with a "Swipe to see it all" hint.

## The circuit (on `/`, after How it works)

![The circuit section: the eight design steps as a flowchart, with the revision loop under it](../pocket-drum/screenshots/site-2026-12-01/circuit-flow.png)

How the board is wired and how the circuit was designed. A flowchart of the eight steps (spec, real parts, block diagram, pin and power budget, sketch to scale, KiCad check, revise, then schematic and PCB) links to one panel per step:

| Step | What it shows |
| --- | --- |
| 01 Spec | What the board must do, as six big numbers. |
| 02 Real parts | All 19 KiCad footprints at the same scale, gold pads on black like the board's finish, with how many of each. |
| 03 Block diagram | The whole circuit: power along the top (USB-C, charger, LiPo, switch, 3.3 V and 5 V), signals below (the RP2350A and everything on it). Point at or tab to a block to light its wires and see its part number, LCSC number and why it was picked. |
| 04 Budgets | The RP2350A's pins (22 of 30) and why the 5 V boost exists: a typical LiPo curve falling under the LEDs' 3.7 V minimum (R1). The curve is illustrative, not measured. |
| 05 Sketch | The six layout studies, B3 marked as chosen. |
| 06 KiCad | The DRC test board, the screen and speaker renders, and the two parts we drew from datasheets. |
| 07 Revise | R1 to R10, one line each; orange dot = still open. |
| 08 Next | KiCad's render of the board as it stands (outline, holes, nothing placed), and what's done and not. The schematic and routing are not started, and the page says so. |

| File | Job |
| --- | --- |
| `app/data/circuit.ts` | Every number and label in the section: blocks and wires (drawn in a 1200 × 600 box), pins, the LiPo curve, steps, spec, revisions, footprint list. Sources are named at the top. |
| `app/components/circuit/CircuitSection.tsx` | The section: flowchart, panels, block diagram, charts. |
| `scripts/make-kicad.py` | Exports the 19 footprints from KiCad (`kicad-cli fp export svg`), crops and recolours them into `public/images/circuit/fp/`, writes their sizes to `app/data/footprints.json`, and renders the board (`kicad-cli pcb render`). Needs KiCad 10. `python3 scripts/make-kicad.py` |
| `scripts/make-images.py` | Also copies the KiCad renders, the part drawings and the six layouts into `public/images/circuit/` and `public/images/layouts/`. |

Rebuild both after a footprint, render or layout changes. Update `circuit.ts` when the parts list or revision log changes.

## Process (the bottom of `/`)

How we made it, below everything else. Data in `app/data/process.ts`, markup in `app/components/ProcessSection.tsx`.

- **Two looping timelapses,** muted, playing only while on screen (a click-to-play poster with reduced motion):
  - building the site: the two coding recordings merged, 39 minutes in 41 seconds (8.4 MB);
  - modelling in Blender: the four Blender recordings merged at double speed (3.1 MB).
  - Made by `zsh scripts/make-timelapses.sh` from `../pocket-drum/videos/screen-recordings/` (needs ffmpeg).
  - **Before publishing:** the coding recording shows the whole screen: the Cloudflare dashboard (with the account ID in the address bar), the GitHub username, the terminal's user name and other chat titles. It's encoded at 1280 px so small text is hard to read. Only 17 frames were checked by eye, so watch it through once before deploying. 16 more frames (one every 2.5 s) were checked on 2026-11-30 and showed: the Cloudflare account ID, readable in the dashboard's address bar, and the name of a build token (not its value); the other repository names in GitHub's new-repository dropdown; `nick@MBA` and a listing of the school folders in the terminal; Google searches signed in; a Codex panel showing the ChatGPT plan. No passwords, token values or email addresses showed up in those frames. Someone still needs to watch it all the way through.
- **Where we started:** the three circuit-basics videos from `../process.md`, ElectroBOOM's large. Thumbnails load from YouTube (`i.ytimg.com`), and each opens the video. Two lines tie series and parallel to this board's power path and 3.3 V rail.
- **Timeline (`#timeline`), labelled "Experience documentation":** the rubric's experience documentation. Every working session, earliest first, each with its date, what was done, the tools and the skills, and a picture where one exists. Above it: two totals (the hours from the time log, linking down to it, and the tools), every tool as a chip, and a line saying Claude Code assisted throughout.
  - **Fisheye:** each entry gets a weight `--m` (0 to 1) from its distance to the pointer, or to the middle of the screen when the pointer is elsewhere. The CSS scales the text by up to 16% and the pill by 25%, thickens the line, and blends grey into ink and orange by that weight. Reach: `FISHEYE` (340 px) in `ProcessSection.tsx`. The text column is capped at 25.5rem so a magnified entry stays inside the page at 1440 px. Reduced motion holds a fixed middle state.
  - **Type:** three styles only: display for the heading, totals and entry titles; body for what was done; one label size (`--tl`, 0.84rem) for dates, times, tools and skills.
  - Sessions are `SESSIONS` in `app/data/process.ts`, from the session timeline in `../HANDOFF.md` and the files' dates. The minutes are the length of each window, not anyone's logged hours: replace or add to them with the team's own time. Add a session there whenever the team works.
- **Artifacts (`#artifacts`), labelled "Design artifacts":** an index of every artifact on the page, sorted into the rubric's kinds (sketches, CAD and model screenshots, exploded views, process diagrams, video, notes). Each entry says what it shows and why it matters, and links to where it is. A closing line says why there are no disassembly photos (nothing was built). Entries are `ARTIFACTS` in `app/data/gallery.ts`: add one whenever an artifact goes on the page. It replaced the "In process" pictures, which only repeated pictures shown elsewhere on the page.
- **Reflections (`#reflections`) and Growth (`#growth`):** the team's own words, kept in Markdown so they're easy to write:
  - `app/content/reflections.md`: one `## ` entry each, with `kind:`, `date:` and `status:` lines. Nine outlines are there (decisions, a success, failures, team, lessons), each with the facts from the logs and questions to answer.
  - `app/content/growth.md`: one `# Name` statement per person, in the rubric's four parts.
  - Both show as plain text in one column: a heading per entry, then its paragraphs and lists. `status: outline` puts a small orange "Outline" tag beside the heading, and the Reflections heading counts how many are left. Change it to `status: done` once it's in your own words. Blank lines split paragraphs; `- ` lines make a list. `app/content/parse.ts` reads them.
  - **Don't generate these.** The rubric grades them on being candid and in the writer's own voice.
- **Hours (`#hours`), labelled "Time log":** the last block on the page, a Date / Activity / Hours table with a total. Rows are `HOURS` in `app/data/process.ts`, one per timeline session to start, every `hours: null`. Put the team's own number in each (`hours: 1.5`). A null draws a dashed blank, the heading counts how many are left, and the total adds up the filled ones. Rows can be renamed, merged or added; they don't have to match the timeline.

## Agent handoff

- Keep portfolio claims precise: distinguish concept, design-verified work, and a physical prototype.
- Change the x-ray's story in `app/data/pocket-drum.ts`, not in the viewer.
- Use route modules in `app/routes/` and declare each URL in `app/routes.ts`.
- Add a Cloudflare binding in `wrangler.jsonc` only when a feature needs it. This showcase currently needs no runtime data service.
- See `../WEBSITE-SHOWCASE-PLAN.md` for structure, assets, visual direction, and rubric gaps.
