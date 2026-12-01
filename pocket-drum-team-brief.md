# Pocket Drum: Project Brief for CJ and James

Everything about our ENGR 1000 project in one place: what we made, how it went, what's on the site, and the growth statement questions you each still need to answer. Read it as a refresher, then write your own answers. Nobody has answered them for you, and nobody should: the rubric grades whether it sounds like you.

**Live site:** _(Nick will add the link)_

---

## What you need to do

1. **Skim this brief.** The timeline (section 4) and the decisions (section 6) matter most.
2. **Check "Who did what" (section 3).** If it gets your part wrong or leaves something out, tell Nick so the site can be fixed.
3. **Write your growth statement** (section 14). It has four parts and runs about 500 to 900 words, in first person and your own voice.
4. **Send it to Nick,** or add it to the site yourself (section 15).

Your tab already exists in the site's Growth section. Until your answers replace them, it shows the questions with an orange "Outline" tag.

---

## Contents

1. The project in a paragraph
2. What the class grades
3. Who did what
4. Timeline and hours
5. The board
6. Key decisions and why
7. Revision log (R1 to R10)
8. Real-world constraints we designed around
9. Tools we used
10. How we learned
11. What's on the site
12. What isn't done yet
13. Reflection entries already on the site
14. Your growth statement: the questions
15. How to add your statement to the site
16. Glossary

---

## 1. The project in a paragraph

We designed a **pocket drum machine**: a circuit board about the size of a phone (75 × 106 mm) with 16 step buttons that each light up, 7 function keys, 2 knobs, a small OLED screen, a speaker, a headphone jack, USB-C and a rechargeable battery. You program a 16-step beat and it plays. The look comes from Teenage Engineering's Pocket Operator, where the bare board *is* the product. Nothing was built physically. Every part is real and in stock at JLCPCB/LCSC, and the main parts cost about $13 a board. The board follows JLCPCB's manufacturing rules, so it could actually be ordered. The deliverable is a portfolio website with a 3D, see-through, part-by-part view of the board.

---

## 2. What the class grades

The rubric never grades the circuit itself. All 100 points go to how we document it.

| Component | Points |
|---|---|
| Design artifacts (sketches, CAD screenshots, exploded views, diagrams, notes) | 25 |
| Reflection entries (successes, failures, decisions, teamwork, lessons) | 25 |
| Experience documentation (hours, activities, skills, tools) | 20 |
| **Engineering growth statement** | **20** |
| Organization and accessibility | 10 |
| Extra credit video (optional) | up to +5 |

**What the growth statement needs** (from the rubric, word for word):

- **18 to 20 points:** "A reflective statement in your own voice that shows how your understanding of engineering has evolved (including where you started), makes specific connections to coursework, and names skills you hope to keep developing, with ideas for how."
- **16 to 17 points:** "Addresses all three parts with genuine reflection. Specific examples or course names would make the connections even clearer."
- **14 to 15 points:** "Addresses one or two of the three parts, with room to bring in the rest."

So, to get full marks:
- Say where you started.
- Name real courses, with course numbers if you know them.
- Point to specific moments in the project.
- For every skill you name, say *how* you'll build it.

---

## 3. Who did what

This is how the site's "How we split the work" reflection describes it now:

- **James** researched which parts to get and which tools people use for a CAD and circuit workflow, and recommended KiCad.
- **CJ** reviewed the site and the scripts and worked with us on the visuals. He also communicated well at the start, which got us going.
- **Nick** did the 3D renders and the sketches, reviewed the layout, deployed the site, and made the close-up, see-through view that steps through the board's eleven parts.
- **Claude Code** (an AI coding assistant) helped throughout: searching parts, checking stock and prices, writing scripts, and building the site.

The same reflection also says the team disagreed once, about the screen, and settled it by picking the cheaper panel that still fit the sketch. It also says that a couple of times two people were waiting on the same part decision without knowing it. If either of those doesn't match what you remember, say so.

---

## 4. Timeline and hours

This is the timeline and hours table exactly as they appear on the site. **If you mention a moment in your statement, use these dates so it matches the site.** The hours are logged for the team as a whole: **31 hours over 17 sessions, Nov 13 to Nov 30.**

| Date | Session | Hours | What happened | Tools |
|---|---|---|---|---|
| Nov 13 | Plan and ideas | 1.5 | Read the assignment plan and rubric. Fifteen circuit ideas in two rounds. | Claude Code |
| Nov 14 | Mood board | 1 | Teenage Engineering's exploded views and a 90s drum machine set the look. | Google Images, yt-dlp |
| Nov 15 | Parts first | 2 | Chose the pocket drum. 19 real parts from JLCPCB's stock, about $13 a board. A pin budget, and the LEDs' 5 V problem caught on paper (R1). | JLCPCB parts library, datasheets |
| Nov 16 | Paper sketch | 1 | The first blueprint of the board, drawn by hand in the notebook: front and side views, with eleven numbered callouts. | By hand |
| Nov 17 | Layouts to scale | 2 | Six layouts drawn to scale with a clash check. The knobs moved from 1 mm to 52 mm apart (R2). B3 chosen and every part's position listed for KiCad. | Python, SVG |
| Nov 18 | Initial Blender mockup | 2.5 | Layout B3 built in Blender from the real part sizes: 369 parts, seven layers, four renders. | Blender, Python |
| Nov 19 | Four finishes | 1.5 | Three more finishes and an enclosure concept, rendered in Cycles. A battery plug clash found and fixed (R3). | Blender Cycles |
| Nov 20 | Circuit basics | 1 | Three videos on how circuits work, ElectroBOOM's first: what a circuit is, series and parallel, current. | YouTube |
| Nov 21 | Into KiCad | 2.5 | Checked the plan against the rubric, then set up KiCad: board outline, JLCPCB's rules, 18 parts imported, every footprint run through the design rule check (DRC). | KiCad, easyeda2kicad, LCSC |
| Nov 22 | Footprint fixes | 2 | R4 to R9: three imported footprints failed review and were swapped for KiCad's; a bare glass screen; the speaker drawn from its datasheet. | KiCad, build123d |
| Nov 24 | Redrawn for the screen | 2 | Layout B3 (v0.3) and 3D model v3 redrawn for the real screen panel, its flex tail folding under it as on the paper sketch (R10). A one-page printed overview of B3 for the notebook. | Python, Blender |
| Nov 25 | Web animations | 2 | Three live 3D loops of the board playing a beat: keys press, knobs turn, lights follow, the screen draws. | three.js |
| Nov 26 | Blue finishes | 1.5 | Three blue finishes and six fixed-camera shots planned for videos. The Blender work screen-recorded. | Blender, Python |
| Nov 27 | The site begins | 2.5 | A React Router site on Cloudflare Workers: first commit, the 3D model loading, the first deploys. Screen-recorded for the timelapse. | React Router, Cloudflare Workers, Git, VS Code |
| Nov 29 | Part by part | 2.5 | The "x-ray": scrolling lights up each of the paper sketch's eleven callouts while the rest of the board turns to glass. | React Three Fiber, GLSL, Blender |
| Nov 30 | The circuit, drawn | 2 | A first screen of rough work, final renders, drag to turn, and the circuit section: footprints exported from KiCad, the block diagram, pin and power budgets. | kicad-cli, SVG, React |
| Nov 30 | Process and timeline | 1.5 | The site became one page: timelapses, the videos we learned from, the timeline, and frames for our reflections. | ffmpeg, React |

---

## 5. The board

### What it does

- **16 step buttons**, each with its own RGB light, for programming a 16-step drum pattern
- **7 function buttons:** Play, Write, Sound, Pattern, BPM, FX, Shift
- **2 knobs** that tweak the selected sound (for example pitch and decay)
- **A small screen** showing BPM, pattern number and sound name
- **A built-in speaker** plus a **3.5 mm headphone jack**
- **USB-C** to charge, load firmware and act as a USB-MIDI device
- **A rechargeable LiPo battery**
- **The board is the product:** bare board on the front, parts and battery on the back

### How the signals connect

```
                      ┌──────────────┐
  16 MB flash ───────►│              │──I2S──► audio chip ──┬──► speaker
  12 MHz crystal ────►│   RP2350A    │                      └──► headphone jack
  USB-C (data) ◄─────►│ (the brain)  │──I2C──► OLED screen (+ audio chip settings)
  23 buttons ────────►│              │──data─► level shifter ──► 16 RGB LEDs
  2 knobs ───────────►│              │
  battery level ─────►│              │
                      └──────────────┘
```

### How the power flows

```
  USB-C 5 V ──► charger ──► LiPo ──► power switch ──┬──► 3.3 V regulator ──► brain, flash, screen, audio chip
                                                    └──► 5 V boost ────────► RGB LEDs, speaker amplifier
```

The power path runs **in series**: the switch cuts everything. The chips all sit **in parallel** on the same 3.3 V rail.

### The 19 main parts

| Job | Part | Why this one |
|---|---|---|
| Brain | Raspberry Pi RP2350A | Has hardware for decimal-number math (drum sounds are mostly that), 520 KB RAM, 30 I/O pins, cheap. The Wokwi simulator can run it. |
| Memory | Winbond W25Q128 (16 MB flash) | The RP2350 has no built-in storage. This holds the firmware and the drum samples. |
| Clock | 12 MHz crystal | The frequency Raspberry Pi's reference designs use. |
| Audio | TI TLV320DAC3100 | One chip drives both the speaker and the headphones, with volume control built in. |
| Speaker | 28 mm, 5 mm thick, 8 Ω | Mounts on the back and plays through slots cut in the board. |
| Headphone jack | PJ-320D, 3.5 mm | Standard, surface mount. |
| Screen | 0.96" 128 × 64 OLED, bare glass panel | 1.3 mm thick, so it sits flush. A flex tail folds through a slot to the back. |
| Buttons (×23) | TS-1187A tactile switch | Only 1.5 mm tall, keeps the board flat. Cheap to assemble at JLCPCB. |
| Diodes (×23) | 1N4148W | One per button, so you can hold several at once without false presses. |
| Step lights (×16) | SK6812MINI-E | Addressable RGB LEDs, all on one data pin. Mounted upside-down, shining through holes in the board. |
| Level shifter | SN74AHCT1G125 | Lifts the chip's 3.3 V data signal to the 5 V the LEDs expect. |
| Knobs (×2) | ALPS RK09K, 10 kΩ | Shaft points straight up and takes a push-on cap. |
| USB-C | TYPE-C-31-M-12 | A very common USB-C socket. |
| USB protection | USBLC6-2SC6 | Protects the USB data lines from static. |
| Charger | MCP73831 | Charges one LiPo cell at up to 500 mA. |
| 3.3 V supply | AP2112K-3.3 | Powers the chips and screen. |
| 5 V supply | TI TPS61023 boost converter | Raises the battery to a steady 5 V for the LEDs and speaker. |
| Power switch | MSK12C02 | Small slide switch on the edge. |
| Battery connector | JST PH, 2-pin | Fits the plug most hobby LiPos come with. |

Off the board: a 500 mAh LiPo pouch (about 5 × 30 × 35 mm) and two knob caps.

### The board itself

- **Size:** 75 × 106 mm, portrait, 8 mm rounded corners, four M2 screw holes
- **Build:** 4 copper layers, 1.6 mm thick, matte black solder mask, gold (ENIG) pads
- **Pin budget:** 22 of the RP2350A's 30 pins used. The 23 buttons sit on a 5 × 5 grid that needs only 10 pins.

---

## 6. Key decisions and why

1. **The pocket drum machine, from 15 ideas.**
   - Round one had five ideas: a macropad, an air monitor, a 555 synth, an LED clock and a name badge. They felt like homework.
   - Round two had ten: a CubeSat, a rocket flight computer, a guitar pedal, the pocket drum, a desk robot, a muscle-controlled hand, a smart ring, a nixie clock, a Geiger counter and a handheld console.
   - The drum machine won because it had a demo you could actually play and the Teenage Engineering look, and it gave us a reason to learn how real circuits work.
2. **A website with a 3D exploded view, not slides.** The rubric names exploded views and CAD screenshots outright, and a site can show the board coming apart.
3. **Parts first, then the sketch.** We started from real, in-stock parts and worked backwards to a layout. That way everything on the drawing is something you could buy.
4. **KiCad for the circuit and board.** James recommended it after researching CAD and circuit workflows.
5. **RP2350A over the older RP2040.** It does decimal math in hardware and costs about 20 cents more. The RP2040 stays the backup.
6. **One audio chip instead of two.** One chip handles the speaker, the headphones and the volume. The catch is that it needs a 1.8 V supply and setup over I2C.
7. **LiPo plus USB-C instead of AAA batteries.** USB-C was needed anyway for programming and MIDI, so one connector does three jobs.
8. **A 5 V boost converter (R1).** The LEDs need at least 3.7 V, and a LiPo sags to about 3.0 V near empty.
9. **Portrait, then layout B3 "Monolith" (R2).**
   - Six layouts were drawn to scale.
   - B3 put the knobs 52 mm apart and needed no new parts.
   - B2 Slim looked bolder, but its speaker fired out the back, where a hand would muffle it.
10. **Bare board as the main version.** We rendered four finishes on the same board.
    - Monolith and Signal are bare boards and need nothing beyond the parts list.
    - Silver and Graphite are enclosure concepts. They look more like finished products but add key caps, light pipes, a screen lens and an aluminium lid and tray.
11. **A bare glass screen instead of a screen module (R8, R10).**
    - **Cost:** about ten extra small parts and one more chip pin.
    - **Gain:** a panel that sits flush.
12. **KiCad's checked footprints instead of the imported ones (R5 to R7).** Three imported footprints failed review.

---

## 7. Revision log (R1 to R10)

Every change to the design after its first draft. Dates match the site's timeline.

| # | Date | Area | Change | Why |
|---|---|---|---|---|
| R1 | Nov 15 | Power | Added a 5 V boost and a level shifter for the step LEDs | The LEDs need at least 3.7 V; a LiPo sags to about 3.0 V near empty |
| R2 | Nov 17 | Layout | Knobs moved from 13 mm to 52 mm apart | Their caps had only 1 mm between them, too tight for fingers |
| R3 | Nov 19 | Battery | Battery plug moved 2 mm | It overlapped the battery by 0.2 mm, found while working out the enclosure |
| R4 | Nov 22 | Footprints | Locating pegs made unplated holes | Plated holes with no copper ring break JLCPCB's rules |
| R5 | Nov 22 | USB-C | Footprint swapped for KiCad's | Two pads were 0.10 mm apart; black solder mask needs 0.13 mm |
| R6 | Nov 22 | Knobs | Footprint swapped for KiCad's | Its keep-out outline crossed itself |
| R7 | Nov 22 | Step LEDs | Footprint swapped for KiCad's | It had no window cut for the upside-down LED to shine through |
| R8 | Nov 22 | Screen | Screen module replaced by a bare glass panel | The listing said "panel", but the datasheet drawing showed a 27 × 28 mm module on a pin header |
| R9 | Nov 22 | Speaker, screen | Speaker footprint drawn; simple 3D models made for both | No CAD data existed for them; we built them from datasheet numbers |
| R10 | Nov 24 | Layout | Layout B3 and 3D model redrawn for the real screen | The 13.9 mm flex tail had to fold back under the screen, or its end would land on a knob's pins |

---

## 8. Real-world constraints we designed around

### Stock

Every part had to be in stock at JLCPCB/LCSC. Some barely are. Here's a recheck on LCSC on **Dec 1**:

| Part | In stock when we made the parts list | In stock Dec 1 | Price at qty 1, Dec 1 |
|---|---|---|---|
| Screen (bare OLED panel) | 228 | 228 | $1.99 |
| Knob pots | 540 | 538 | $0.60 |
| Audio chip | 799 | 787 | $1.98 |
| RP2350A (brain) | 5,610 | 5,146 | $1.32 |

The screen is the scarcest part, so we named a backup panel with the same size and a compatible controller.

### Datasheets

- The LEDs' minimum voltage (3.7 V) led to the 5 V boost (R1).
- The screen's datasheet drawing, not its listing title, showed what we were really buying (R8).
- The screen panel's tail length (13.9 mm) decided which way it folds (R10).

### Design rules (JLCPCB's limits for our 4-layer board)

| Rule | JLCPCB minimum | What we use day to day |
|---|---|---|
| Clearance between copper | 0.10 mm | 0.15 mm |
| Track width | 0.09 mm | 0.20 mm |
| Solder mask between pads (black mask) | 0.13 mm | |
| Pad hole to pad hole | 0.45 mm | |
| Ring of copper around a plated hole | 0.15 mm | |
| Silkscreen text | 1.0 mm tall, 0.15 mm thick | |
| Copper to board edge | 0.20 mm | |

To prove the custom rules worked, we built a test board that broke them on purpose. DRC caught both breaks. With the rules file removed, it caught neither.

---

## 9. Tools we used

24 tools, as listed on the site's timeline:

| Tool | What it was for |
|---|---|
| Claude Code | AI assistant: research, scripts, site code |
| Google Images | Mood board research |
| yt-dlp | Downloading a reference video for the mood board |
| JLCPCB parts library, LCSC | Finding real parts, stock, prices and datasheets |
| Datasheets | Voltages, sizes and pinouts for every part |
| Python | Scripts that draw the layouts, check for clashes, and build the 3D model |
| SVG | The scale drawings of each layout |
| Blender, Blender Cycles | The 3D model and the rendered finishes |
| YouTube | Learning circuit basics, plus KiCad and Blender tutorials |
| KiCad, kicad-cli | Board outline, design rules, footprints, checks, exports for the site |
| easyeda2kicad | Importing parts from LCSC into KiCad |
| build123d | 3D models of the speaker and screen panel, made from datasheet outlines |
| three.js, React Three Fiber, GLSL | 3D on the web: the animations and the see-through view |
| React, React Router | The website itself |
| Cloudflare Workers | Hosting the website |
| Git, VS Code | Version control and editing code |
| ffmpeg | Cutting the timelapse videos |

---

## 10. How we learned

Most of the electrical side was learned outside class, on YouTube.

| Video | Channel | Length |
|---|---|---|
| [What's a Circuit, Series and Parallel (ElectroBOOM101–005)](https://youtu.be/AMXWm_bnsTE) | ElectroBOOM | 10:45 |
| [How Electricity Works, for visual learners](https://youtu.be/3KePcASD0NQ) | The Engineering Mindset | 18:35 |
| [DC Series circuits explained](https://youtu.be/VV6tZ3Aqfuc) | The Engineering Mindset | 11:29 |

ElectroBOOM's basics series covers voltage and current, AC vs DC, resistors, what a circuit is, series and parallel, capacitors, inductors, Kirchhoff's laws, diodes, transistors and op-amps. We also used YouTube tutorials for KiCad and Blender.

---

## 11. What's on the site

The site is one long page, top to bottom:

1. **Opening:** the title, shown next to the rough work: the paper sketch, layouts A and B, layout B3 and the first render.
2. **Part by part (the x-ray):** scrolling steps through the paper sketch's eleven callouts. The part in focus stays solid and everything else turns to see-through glass. The stops are:
   - the screen, the flex slot and the speaker
   - the knobs, the function keys and the step keys
   - the USB-C, the headphone jack and the power switch
   - the mounting holes and the LiPo
   - "Back together", the whole board reassembled

   You can drag to turn the camera at any stop.
3. **The circuit:** a flowchart of the eight design steps:
   1. spec
   2. real parts
   3. block diagram
   4. pin and power budget
   5. sketch to scale
   6. KiCad check
   7. revise
   8. schematic and PCB (not started yet)

   It also shows all 19 footprints exported from KiCad at true scale, an interactive block diagram, the pin and battery charts, the six layouts, and the revision log.
4. **Final renders:** the four finishes (Monolith, Signal, Silver, Graphite) and six single shots.
5. **Process:**
   - two timelapses, one of coding the site and one of modelling in Blender
   - the videos we learned from
   - the timeline, the in-process images and the reflection entries
   - the **Growth** section, with one tab each for Nick, CJ and James
   - the hours table

---

## 12. What isn't done yet

Good material for "skills I want to keep building":

- **Schematic and PCB:** nothing is wired or routed in KiCad yet. The board outline, rules and all 19 footprints are ready.
- **Firmware:** the drum engine hasn't been written. The plan is to try it in the Wokwi simulator, which can run the RP2350.
- **Videos:** three blue finishes (Navy, Cobalt, Ice) and six camera shots are designed, but not rendered.
- **Building it for real:** ordering the board, soldering, and testing.
- **Open questions:**
  - Should the headphone jack mute the speaker automatically? That needs a jack with a detect pin.
  - Do we keep the flat 1.5 mm buttons, or switch to taller ones that feel better to drum on?
  - Should the back plate be 3D printed or laser cut?

---

## 13. Reflection entries already on the site

These are written in Nick's voice. You can mention the same moments, but write about what *you* saw or did.

| Entry | Kind | Date | Its lesson |
|---|---|---|---|
| Fifteen ideas, one drum machine | Decision | Nov 13 | Pick the idea you can picture on a desk, not just the one that sounds smart on paper. |
| Caught on paper: the LEDs need 5 V | Success | Nov 15 | The datasheet is cheaper than a bad board. |
| Portrait, then B3 | Decision | Nov 17 | A layout can look fine in a list and be unusable in a hand. |
| Three footprints failed review | Failure | Nov 21 to 22 | A part someone else drew is a guess until you check it. |
| A module isn't a panel | Decision | Nov 22 to 24 | Don't trust the listing title. Check the drawing in the datasheet before you order. |
| The exploded view looked wrong | Failure | Nov 29 | Show one thing clearly at a time, not everything at once. |
| How we split the work | Team | Nov 13 to 30 | (Section 3) |
| Learning circuits from ElectroBOOM | Lesson | Nov 20 | Series and parallel, and where each shows up on our board. |
| Working with an AI assistant | Lesson | Nov 13 to 30 | An AI is good at gathering and drafting, but someone still has to have the taste and check the work. |

---

## 14. Your growth statement: the questions

**The basics:**
- Four parts, about 500 to 900 words in total.
- First person, in your own voice. Write it the way you'd say it.
- Be specific: dates, parts, numbers, course names.
- You don't have to answer every bullet. They're there to get you started. You do have to cover all four parts.

Under each part, "Things to think about" is a list of prompts, not answers. Use what fits your experience and skip what doesn't.

### Part 1: Where I started

- What did you think engineering was before ENGR 1000?
- Had you designed a circuit, or anything electronic, before this project?
- What did you expect this project to be like?

**Things to think about:**
- What did you already know about circuits, CAD, 3D or websites coming in?
- Did your picture of the project change when we picked the drum machine, or when we decided on a site instead of slides?

### Part 2: How my understanding changed

- Pick two or three moments from the timeline that changed how you think. For example:
  - finding the LED voltage problem on paper (R1)
  - choosing B3 by drawing to scale (R2)
  - footprints that looked right but failed review (R4 to R7)
- Engineering as trade-offs: what did you give up for what?
- Real constraints: parts in stock, datasheets, design rules. How did they shape the design?
- Documenting as you go: did keeping a log change how you worked?

**Things to think about:**
- **Your own moments:** a moment from the part of the work you did yourself is usually the strongest. Look at section 3 and the timeline in section 4.
- **Trade-offs:** section 6 lists many, such as bare board vs enclosure, one audio chip vs two, the screen panel vs module, and B3 vs B2 Slim. Which ones did you see or argue about?
- **Constraints:** section 8 has the stock numbers, the datasheet limits and the design rules. Did any of them surprise you?
- **Documenting:** what was it like working on a project where everything (hours, revisions, reasons) got written down?

### Part 3: Connections to coursework

- Name specific courses, not just "my classes": "[course name] taught me [idea], and it showed up when [moment in this project]."
- Which ideas from ENGR 1000 itself did you use?
- What do you now want to take a course in because of this project?

**Things to think about:**
- **Where class ideas show up in the project.** Use any of these, or none:
  - series and parallel circuits (the power path and the 3.3 V rail)
  - binary and logic (16 on/off steps, the button grid)
  - energy and power (the boost converter, battery life)
  - working to scale and units (the layouts, the design rules in millimetres)
  - programming (the scripts, the website)
  - writing and presenting (the site, the reflections)
- **Pick your own connections.** Nick's statement already ties the button grid to a discrete math course, battery life to Calculus 2, and the boost converter to Physics 1. Connections from your own courses will keep yours distinct.
- **ENGR 1000 itself:** the design process, human-centered design, teamwork, planning, and documenting. Which did you actually use?
- **Next courses:** which subject from this project would you want a whole course in?

### Part 4: Skills I want to keep building

- Name two or three skills, each with *how* you'll build it.

**Things to think about:**
- **What's left:** section 12 lists what isn't done yet: the schematic and PCB, the firmware, the videos, and building it for real.
- **Tools:** section 9 lists the tools we used. Which did you touch, and which do you want to get better at?
- **Name the how:** a specific course, tutorial series, project, club, or kit.

---

## 15. How to add your statement to the site

**Option A (easiest):** send your text to Nick, and he'll drop it into your tab.

**Option B (if you have the repo):**
1. Open `pocket-drum-showcase/app/content/growth.md`.
2. Find your block, which starts with `# CJ` or `# James`.
3. Under each `## ` heading, replace the question bullets with your answer.
4. Change `status: outline` to `status: done` for each part you finish. That removes the orange "Outline" tag.

**Formatting rules for that file:**
- A blank line starts a new paragraph.
- A line starting with `- ` becomes a bullet point.
- Other markdown (bold, links, headings of your own) won't render, so keep it to plain text.

**A template to fill in:**

```
# Your name

## Where I started
status: done

Your paragraph here.

## How my understanding changed
status: done

Your paragraphs here.

## Connections to coursework
status: done

Your paragraphs here.

## Skills I want to keep building
status: done

- Skill one: how you'll build it.
- Skill two: how you'll build it.
```

---

## 16. Glossary

| Term | What it means |
|---|---|
| **PCB** | Printed circuit board: the board the parts are soldered to, with copper wires (tracks) printed on its layers |
| **Schematic** | The circuit drawn as symbols and connections, before it becomes a physical board |
| **Footprint** | The pattern of copper pads and holes on the board where one part is soldered |
| **DRC** | Design rule check: KiCad's automatic check that nothing breaks the board maker's rules |
| **JLCPCB / LCSC** | A Chinese board maker and its parts store. Real stock and prices came from there. |
| **KiCad** | Free software for drawing schematics and designing PCBs |
| **Datasheet** | The maker's document for a part: sizes, voltages, pins, drawings |
| **LiPo** | Lithium polymer battery: flat, rechargeable, 3.0 to 4.2 V |
| **Boost converter** | A circuit that raises a voltage (here, battery to 5 V) using an inductor and fast switching |
| **Regulator** | A part that holds a voltage steady (here, 3.3 V for the chips) |
| **Level shifter** | Translates a signal from one voltage to another (3.3 V data to 5 V for the LEDs) |
| **Series / parallel** | In series, current has one path through each part; in parallel, it splits across side-by-side parts |
| **I2C, I2S** | Two ways chips talk: I2C for settings and the screen, I2S for audio data |
| **OLED** | The type of screen: each pixel makes its own light |
| **Addressable LED** | An LED with a tiny chip inside, so one data wire can set every LED's colour |
| **Button matrix** | Wiring buttons in a grid of rows and columns, so 23 buttons need 10 pins instead of 23 |
| **Solder mask** | The coloured coating on a board (ours is matte black) that keeps solder off where it shouldn't go |
| **ENIG** | A gold surface finish on the pads |
| **Flex tail** | The thin ribbon cable coming off the screen panel |
| **Exploded view** | A drawing or 3D view with the layers pulled apart to show how it goes together |
| **Render** | A realistic image made by 3D software (Blender) |
| **GLB** | A 3D model file the website loads |
| **three.js / React Three Fiber** | Libraries for showing 3D in a web browser |
| **Wokwi** | An online simulator that can run microcontroller code with virtual buttons, screens and LEDs |
| **Firmware** | The code that runs on the board's chip |
