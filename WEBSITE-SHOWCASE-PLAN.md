# Pocket Drum — Website Showcase Plan

## Recommendation

Make this a **two-page portfolio with one visual system**:

1. **`/` — Pocket Drum**: a product-style project showcase that makes the device, interaction model, and build decisions immediately legible.
2. **`/process` — Engineering Record**: the proof layer for the ENGR 1000 rubric: artifacts, dated work, decisions, reflections, and the Engineering Growth Statement.

If only one page is permitted, retain this order as sections on a single scrolling page and turn the top navigation into anchors. Do **not** make the main experience a gallery of every file; lead with the finished object, then show a deliberately selected evidence trail.

The project is a **designed, manufacturability-minded concept**, not a built prototype. Copy and labels should distinguish *concept*, *specified*, *verified in design*, and *next step* from *built* or *tested*. This preserves credibility and turns the unfinished schematic/firmware into a clear learning story.

---

## Visual direction

Use the visual language already established in `pocket-drum/animations/css/anim.css` and the Graphite renders.

| Element | Direction |
|---|---|
| Tone | Calm, technical, product-editorial—not a glossy product ad and not a classroom report. |
| Base | Warm light gray paper: `#e8e7e3`; near-black ink: `#141518`. |
| Accent | Safety orange: `#e84a00`. Reserve it for play/active moments, numbered steps, links, and decision markers. |
| Type | System sans for reading; system mono, uppercase and tracked, for labels, dates, specifications, and navigation. |
| Images | Full-bleed only when an image proves a major idea. Keep artifact images on white/paper fields with concise captions. |
| Motion | One meaningful live 3D moment per major subject: hero, making a beat, exploded view. Offer posters as graceful fallbacks and respect reduced motion. |
| Grid | Desktop: 12 columns, 56–72 px outer margin, generous vertical intervals. Mobile: one column, 20 px edge padding. |

### Status key

Every technical claim should carry one of these quiet, repeatable tags:

`CONCEPT` · `DESIGN VERIFIED` · `IN PROGRESS` · `NEXT`

Examples: the 3D mockup and collision/DRC checks are **DESIGN VERIFIED**; schematic, firmware, and physical prototype are **IN PROGRESS**; the sound engine is a **CONCEPT / NEXT** item. Do not hide these distinctions in footnotes.

---

## Site map and visitor path

```mermaid
flowchart TD
  A[Landing: Pocket Drum] --> B[What it is + key facts]
  B --> C[Make a beat: interactive walkthrough]
  C --> D[Inside the beat: exploded build]
  D --> E[Three decisions that changed it]
  E --> F[Process / Engineering Record]
  F --> G[Artifacts and dated experience]
  G --> H[Reflections + growth statement]
```

The landing page should answer, in order: **What is it? What can it do? How was it engineered? What changed because of evidence?** The second page answers: **What did the team actually do, learn, and plan next?**

---

## Page 1 — `Pocket Drum`

### Desktop wireframe

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ POCKET DRUM                    PROJECT   PROCESS   ARTIFACTS          ↗     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ENGR 1000 · CIRCUIT CONCEPT                              [live 3D hero]  │
│  POCKET DRUM                                                               │
│  A pocket-sized, 16-step drum machine                                    ╲ │
│  designed from real parts outward.                                       ╱ │
│                                                                            │ │
│  16 step lights · 23 controls · OLED · speaker · USB-C                    │
│  [Watch it play ↓]          [View engineering record →]                   │
│                                                                             │
│  small note: Product concept · design artifacts through Nov. 30, 2026     │
├─────────────────────────────────────────────────────────────────────────────┤
│  01 / THE BRIEF                       75 × 106 mm                         │
│  A concise paragraph                  4-layer PCB · 19 main part types    │
│  + signal/power block diagram          16 RGB steps · LiPo + USB-C         │
├─────────────────────────────────────────────────────────────────────────────┤
│  02 / MAKE A BEAT                                                             │
│  ┌──────────────────────── live walkthrough / poster ───────────────────┐ │
│  │  01 choose a sound · 02 tap steps · 03 play · 04 shape · 05 clear    │ │
│  └──────────────────────────────────────────────────────────────────────┘ │
│  Caption + plain-language interaction explanation                            │
├─────────────────────────────────────────────────────────────────────────────┤
│  03 / INSIDE THE BEAT                                      [dark field]   │
│  ┌──────────────── exploded animation / Silver poster ──────────────────┐ │
│  │  caps / lid / controls / PCB / components / battery / back plate     │ │
│  └──────────────────────────────────────────────────────────────────────┘ │
│  Legend: explain what each layer does, rather than merely naming it.       │
├─────────────────────────────────────────────────────────────────────────────┤
│  04 / THREE DESIGN DECISIONS                                                │
│  [01] LEDs need 5 V        [02] Knobs: 1 mm → 52 mm      [03] OLED panel  │
│  power check → boost       paper sketch → B3 Monolith      real flex tail  │
│  + level shifter           chosen                           drives slot    │
│  [detail links to process anchors]                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│  05 / FROM SKETCH TO MODEL                                                   │
│  [B3 notebook sketch]        →        [v2 vs v3 screen comparison]        │
│  Captions identify what changed and the evidence behind it.                 │
├─────────────────────────────────────────────────────────────────────────────┤
│  Next: schematic → routed PCB → Wokwi demo → enclosure prototype           │
│  [Read the engineering record →]                           team / course   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Section plan

| # | Section | Purpose and content | Preferred asset(s) |
|---|---|---|---|
| Hero | **Pocket Drum** | State the one-sentence concept and three/four high-value facts. Give the hero enough room that the animated Graphite device feels like the subject, not decoration. | Live `animations/hero.html`; fallback `animations/posters/hero.png`; static alternative `renders/b3-graphite-hero.png`. |
| 01 | **The brief** | Explain: 16-step drum sequencing, 23 buttons, two sound knobs, OLED, built-in speaker/headphone jack, USB-C, rechargeable battery. Pair it with a simplified version of the parts-list signal/power diagram. | Redraw the block diagram from `parts-list.md` as a clean SVG; do not use the full parts table here. |
| 02 | **Make a beat** | Show the interface in five actions. The visitor should understand the input model without reading a manual. | `animations/walkthrough.html` or its storyboard poster. |
| 03 | **Inside the beat** | Reveal layer hierarchy and relate parts to function: interaction surface → PCB → compute/audio/power → battery/back. Put this section on a near-black field to match the existing exploded animation and mood-board reference. | `animations/exploded.html`; fallback `posters/exploded.png`; optionally `renders/b3-silver-exploded.png` at large size. |
| 04 | **Three decisions that changed the design** | Make iteration visible. Each item has a short “problem → response → lesson” structure. This is the best place to earn reflection points without making the landing page feel like an essay. | Revision R1, R2, R8/R10; comparison `renders/v2-vs-v3-screen.png`. |
| 05 | **From sketch to model** | Prove the model originated in scaled engineering sketches, not just styling. | `sketches/notebook/b3-overview.png` and `renders/v2-vs-v3-screen.png`. |
| Footer/CTA | **What comes next** | Link plainly to `/process`; list the remaining build sequence. | Text only; do not add another image. |

### Hero content hierarchy

```text
EYEBROW       ENGR 1000 · CIRCUIT CONCEPT
HEADLINE      Pocket Drum
DECK          A pocket-sized, 16-step drum machine designed from real parts outward.
FACT STRIP    16 RGB steps / 23 controls / OLED / USB-C + LiPo
PRIMARY CTA   Watch it play
SECONDARY     Read the engineering record
TRUTH LINE    Product concept · design work documented through Nov. 30, 2026
```

Avoid a marketing claim such as “the ultimate drum machine.” The strongest claim is specific: it is a 75 × 106 mm concept whose controls, components, PCB constraints, model, and animations agree.

---

## Page 2 — `Engineering Record`

This page is deliberately calmer and denser. It should satisfy all four required portfolio components without asking a grader to hunt for them. A compact fixed/local table of contents should jump to the four labels below.

### Desktop wireframe

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ POCKET DRUM                    PROJECT   PROCESS   ARTIFACTS          ↗     │
├─────────────────────────────────────────────────────────────────────────────┤
│  ENGINEERING RECORD                                                         │
│  The evidence behind the concept.                                           │
│  [Experience] [Artifacts] [Reflections] [Growth statement]                  │
├─────────────────────────────────────────────────────────────────────────────┤
│  EXPERIENCE DOCUMENTATION                                                    │
│  date / duration / activity / tools / skill developed                       │
│  ─────────────────────────────────────────────────────────────────────────  │
│  Nov 17  ·  ...  ·  research + scale sketches  · JLCPCB / Python / Blender │
│  Nov 21  ·  ...  ·  KiCad setup + footprints  · KiCad / DRC / datasheets   │
│  [Add real team hours and authorship before publish]                         │
├─────────────────────────────────────────────────────────────────────────────┤
│  DESIGN ARTIFACTS                                                            │
│  [scaled B3 sketch]     [layout alternatives]     [screen revision]         │
│  caption                  caption                    caption                 │
│                                                                             │
│  [KiCad board]           [footprint evidence]       [render evolution]      │
│  caption                  caption                    caption                 │
├─────────────────────────────────────────────────────────────────────────────┤
│  REFLECTION ENTRIES                                                         │
│  01 What the LED voltage check changed                                      │
│  02 What drawing to scale revealed                                          │
│  03 What imported footprints taught us                                      │
│  each: situation / decision / evidence / lesson / teammate contribution     │
├─────────────────────────────────────────────────────────────────────────────┤
│  ENGINEERING GROWTH STATEMENT                                                │
│  1–2 page reflection in the student/team's own voice                         │
│  [read on page] or [accessible linked PDF]                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│  SOURCE NOTE · Files, tools, and dates · Back to Pocket Drum                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Required-component plan

| Rubric section | Page treatment | Content needed before publication |
|---|---|---|
| **Experience Documentation** | A dated log, not an inferred timeline. Use 5–10 rows with actual hours, activities, tools/technologies, and skills. Name contributors where appropriate. | The repository’s session timeline is useful reference, but it explicitly is **not** an hours log. Replace placeholders with each student’s real time and contribution. |
| **Design Artifacts** | Six to eight captioned artifacts in chronological pairs. Every caption says what it shows, why it mattered, and one technical detail. | Existing material is rich enough: layout alternatives, notebook drawing, R1/R2/R8/R10 comparisons, KiCad checks, renders, animation storyboards, and process recordings. |
| **Reflection Entries** | Three or four expandable/readable entries. Keep each in the author’s own voice and include a “what I would do next/differently” line. | Write team-specific reflections; the revision log supplies evidence but should not be presented as a personal reflection verbatim. |
| **Engineering Growth Statement** | An intentionally readable 1–2 page final section—either HTML text on the page or an accessible PDF with a one-paragraph HTML summary. | Still missing. It must connect an earlier view of engineering, ENGR/coursework, and skills the student plans to develop. |
| **Organization & accessibility** | Persistent nav, four plainly labelled headings, descriptive alt text, motion controls, poster fallbacks, keyboard operation, and readable contrast. | Test every image/video link and mobile layout before submission. |

### Artifact sequence

Use this order; it tells a coherent story and avoids repeating four nearly identical renders.

1. **Options → decision:** `sketches/layout-b2-slim.png`, `layout-b3-monolith.png`, and one other alternative in a three-up comparison. Caption why B3 won: 52 mm knob spacing, front speaker, same parts.
2. **Scale → system:** `sketches/notebook/b3-overview.png`. Caption the 75 × 106 mm board, 5 × 5 matrix, signal/power blocks, and shared coordinate source.
3. **Constraint → power revision:** a small illustrated R1 block based on the 3.0 V LiPo / 3.7 V LED problem, then the 5 V boost + level shifter response.
4. **Evidence → interface revision:** `sketches/parts/b3-screen-v0.2-vs-v0.3.png` or `renders/v2-vs-v3-screen.png`. Caption the 22.5 mm slot and flex-tail routing.
5. **Manufacturability → footprint verification:** `kicad/parts-check.png` plus two close screenshots (USB-C and reverse-mount LED or OLED). Caption the black-mask clearance, NPTH locating pegs, and DRC test logic.
6. **Model → communication:** one hero render and the `storyboard-exploded.png` sequence. Caption how the same model became an exploded explanation and browser animation.

Keep the Blender screen recordings in a small “process clips” row on the Process page rather than autoplaying them. They establish authorship and iteration; label duration and provide controls.

---

## Asset selection and restraint

| Need | Use | Avoid |
|---|---|---|
| Main hero | Graphite live hero or `b3-graphite-hero.png` | The four-finish lineup as the opening image—too many choices before the concept is understood. |
| Visual product range | `b3-all-lineup.png` near the bottom of Page 1, labelled “four finish studies, same board” | Treating all finishes as settled products. Silver and Graphite are enclosure concepts. |
| Exploded explanation | The live Silver animation / Silver exploded render | A static render without labels; the layers need functional explanation. |
| Process evidence | Notebook overview, screen comparison, KiCad verification images | The empty schematic as evidence of a finished circuit. Label it honestly as setup/in progress if shown. |
| Inspiration | Mood-board images only in a small attributed “visual references” strip or not at all | Leading with Teenage Engineering references; Pocket Drum must lead with its own work. |
| Videos | 3 screen recordings in a controlled gallery, no autoplay | The 15-second downloaded DR-550 reference video; it is inspiration, not project evidence. |

---

## Responsive behavior

```text
DESKTOP (≥ 960 px)                TABLET (640–959 px)           MOBILE (< 640 px)
────────────────────────          ─────────────────────────     ─────────────────────────
Hero: copy left / 3D right        Hero: same, shorter deck      Copy first, 3D below
Artifacts: 3-up / 2-up grids      Artifacts: 2-up grids         One image per row
Exploded: labels beside model      Labels limited to legend       Labels collapse to list
Sticky section nav                 Normal inline nav              Menu + anchor list
Full fact strip                    Facts wrap                     Facts become 2 × 2 grid
```

On phones, do not scale the dense notebook page until it becomes illegible. Use a cropped/detail view plus a “view full drawing” link or modal. Start the motion sections paused for reduced-motion settings and keep a visible poster fallback.

---

## Copy and caption rules

- Captions use **what / why / evidence**: “The B3 layout moved the knobs from 13 mm to 52 mm apart; drawing at 1:1 exposed the original 1 mm cap gap before PCB work began.”
- Make the meaningful numbers easy to scan: 75 × 106 mm, 23 controls, 16 RGB LEDs, 22 of 30 pins allocated, 0 clashes in the revised sketch, 4-layer board.
- Use first person only in reflections and growth writing; use direct neutral language in technical sections.
- Avoid claiming a “working prototype,” “final PCB,” “tested sound,” or “manufactured enclosure.” Those are not supported by the current record.
- Add alt text that names the object and the learning point, not merely “Pocket Drum render.”

---

## Build order when implementation begins

1. Populate the missing experience log, reflection entries, growth statement, names, and attribution.
2. Build the shared shell, type/color tokens, accessible navigation, and status tags.
3. Assemble Page 1 with static posters first; add the three live animations only after layout and fallbacks work.
4. Add Page 2 artifacts and captions in the prescribed sequence.
5. Run an accuracy pass: concept vs. verified vs. in-progress wording, image provenance, date consistency, and no dead links.
6. Test keyboard navigation, reduced-motion fallback, mobile image legibility, performance, and each required rubric heading.

## Final pre-publish checklist

- [ ] The four rubric components are visible by name.
- [ ] Actual individual/team hours—not the repository session times—are present.
- [ ] Every selected artifact has a technical, explanatory caption.
- [ ] At least three personal/team reflection entries discuss a success, setback, decision, interaction, and lesson.
- [ ] The Growth Statement is 1–2 pages and in the author’s own voice.
- [ ] Every live animation has a static poster fallback and accessible controls.
- [ ] The site never implies that the unfinished schematic, firmware, or enclosure has been completed or physically tested.
