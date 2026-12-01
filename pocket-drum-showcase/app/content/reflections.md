<!--
Reflection entries (rubric: 25 points). Shown on the home page under
"Reflection entries", in this order.

How to write one:
  - Each entry starts with "## " and a title.
  - The lines right under the title are settings:
      kind:   Success, Failure, Decision, Team or Lesson
      date:   when it happened (shown as a small label)
      status: outline  (shown as a dashed draft card, bullets and all)
              done     (shown as a finished entry)
  - Below a blank line, write the entry. Blank lines split paragraphs.
    Lines starting with "- " become a list.
  - When an entry is in your own words, change "status: outline" to
    "status: done" and delete the prompts you've answered.

The bullets below are an outline, not the reflection. The facts in them come
from revisions.md and HANDOFF.md; the questions are for you to answer.
The rubric asks for entries that are candid and in your own voice, cover
successes and setbacks, explain the why behind decisions, describe team
interactions, and name lessons learned. Failures count as useful data.
-->

## Fifteen ideas, one drum machine
kind: Decision
date: Nov 29
status: outline

- What happened: two rounds of circuit ideas. Round one (a CAD macropad, an air-quality monitor, a 555 synth, an LED clock, a name badge) felt flat. Round two had ten more, and the pocket drum machine won.
- Why did round one not excite you? Say it plainly.
- What made the drum machine click: a playable demo, the Teenage Engineering look, something else?
- Did anyone on the team want a different idea? How did you settle it?
- Lesson: what would you tell yourself about picking a project next time?

## Caught on paper: the LEDs need 5 V
kind: Success
date: Nov 29
status: outline

- What happened: the SK6812 step lights need at least 3.7 V, but a LiPo sags to about 3.0 V near empty. We added a 5 V boost converter (TPS61023) and a level shifter (R1).
- How it was found: by reading the minimum voltage in every datasheet, before anything was drawn.
- What would have happened if it had been missed? (Lights dimming or failing as the battery drains.)
- How did it feel to find a failure with no hardware at all?
- Lesson, in your words.

## Portrait, then B3
kind: Decision
date: Nov 29
status: outline

- What happened: six layouts drawn to scale. A and B put the two knobs 1 mm apart. B3 put them 52 mm apart, kept the speaker firing forwards and needed no new parts (R2). B2 Slim was the runner-up but fired its speaker out the back.
- Why portrait over landscape? (Your reason, not the spec's.)
- What did drawing to scale show you that the parts list couldn't?
- Was there a layout you liked more that lost? Why did it lose?

## Three footprints failed review
kind: Failure
date: Nov 30
status: outline

- What happened: footprints imported from LCSC looked fine but weren't (R4 to R7). The USB-C pads sat 0.10 mm apart, too close for black solder mask. The knob's keep-out outline crossed itself. The LED had no window for its light. Locating pegs came in as plated holes with no ring.
- How it was caught: a test board with every footprint, run through JLCPCB's design rules; one by reading the files.
- The fix: KiCad's own checked footprints, with the 3D models realigned and checked from below as well as above.
- What does this teach you about trusting parts someone else drew?

## A module isn't a panel
kind: Decision
date: Nov 30
status: outline

- What happened: the screen we'd listed turned out to be a 27 × 28 mm module on a pin header. We switched to a bare 1.3 mm glass panel (R8), then redrew the sketch and 3D model around it (R10).
- The cost: about ten small parts the module had built in, and one more chip pin.
- Why was the sleeker option worth it, or was it?
- Lesson: a listing's title vs the datasheet's drawing.

## The exploded view looked wrong
kind: Failure
date: Dec 1
status: outline

- What happened: the site's first exploded view turned every part not in focus into a plain triangle wireframe. It read as noise.
- The fix: the part in focus stays solid, the rest turns to glass, and the scroll follows the paper sketch's eleven callouts.
- What would you do differently from the start?
- What did this teach you about showing a design to someone who didn't make it?

## How we split the work
kind: Team
date: Nov 29 to Dec 1
status: outline

- Who did what? (For example: power, the chip and parts, the case and 3D model, the site.)
- How did you decide who took what?
- One moment you disagreed, and how it was settled.
- What would you change about how you worked together?

## Learning circuits from ElectroBOOM
kind: Lesson
date: Nov 30
status: outline

- What did you know about circuits before the videos? Be honest.
- What clicked: what a circuit is, series and parallel.
- Where it shows on our board: the power path runs in series through the switch; the chip, flash, screen and audio chip sit in parallel on the 3.3 V rail.
- What still confuses you, and what would you learn next?

## Working with an AI assistant
kind: Lesson
date: Nov 29 to Dec 1
status: outline

- What Claude Code did: parts research, scripts, the 3D model and renders, KiCad setup, this site.
- What you decided and checked yourselves.
- Where it was wrong or needed correcting, and how you noticed.
- What did you learn about directing and checking a tool like this?
