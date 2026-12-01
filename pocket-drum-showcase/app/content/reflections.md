<!--
Reflection entries (rubric: 25 points). Shown on the home page under
"Reflection entries", in this order.

How to write one:
  - Each entry starts with "## " and a title.
  - The lines right under the title are settings:
      kind:   Success, Failure, Decision, Team or Lesson
      date:   when it happened (shown as a small label)
      status: outline  (an orange "Outline" tag beside the title)
              done     (shown as a finished entry)
  - Below a blank line, write the entry. Blank lines split paragraphs.
    Lines starting with "- " become a list.
  - These are first drafts in plain language. Rewrite them in your own
    voice, then leave "status: done".

The facts come from revisions.md and HANDOFF.md.
-->

## Fifteen ideas, one drum machine
kind: Decision
date: Nov 13
status: done

Round one had five ideas and none of them got me excited. A macropad, an air monitor, a 555 synth, an LED clock, a name badge. They worked, but they felt like homework. So we did a second round and the pocket drum machine stood out right away. It had a demo you could actually play, it had the Teenage Engineering look, and it gave us a reason to learn how real circuits work.

Nobody really fought for a different one. As soon as the drum machine came up, we all knew it was the one. Lesson: pick the idea you can picture on a desk, not just the one that sounds smart on paper.

## Caught on paper: the LEDs need 5 V
kind: Success
date: Nov 15
status: done

The SK6812 step LEDs need at least 3.7 V. A LiPo sags to about 3.0 V when it's almost dead, so near the end of the battery the lights would dim or quit. We caught it by reading the minimum voltage in every datasheet before we drew anything. The fix was a 5 V boost converter (TPS61023) and a level shifter on the data line.

If we'd missed it, the lights would just fade as the battery died and we probably would have blamed the code. It felt good to catch a real failure with no hardware at all. Lesson: the datasheet is cheaper than a bad board.

## Portrait, then B3
kind: Decision
date: Nov 17
status: done

We drew six layouts to scale. A and B put the two knobs 1 mm apart, which is way too close for fingers. B3 moved them 52 mm apart, kept the speaker firing forward, and didn't need any new parts. B2 Slim was the runner up but its speaker fired out the back.

Drawing to scale showed stuff the parts list couldn't. A layout can look fine in a list and be unusable in a hand. I liked the end result because it looked modern without looking like an oversized radio or a calculator sitting in the middle of a box.

## Three footprints failed review
kind: Failure
date: Nov 21 to 22
status: done

The footprints we imported from LCSC looked fine and weren't. The USB-C pads sat 0.10 mm apart, too close for black solder mask. The knob's keep-out outline crossed itself. The LED had no window for its light. We caught it with a test board that held every footprint, run through JLCPCB's rules.

The fix was to use KiCad's own checked footprints and realign the 3D models, checking them from below as well as above. Lesson: a part someone else drew is a guess until you check it. Same part number doesn't mean the footprint is right.

## A module isn't a panel
kind: Decision
date: Nov 22 to 24
status: done

The screen we listed turned out to be a 27 x 28 mm module on a pin header, not a bare panel. We switched to a bare 1.3 mm glass panel and then redrew the sketch and the 3D model around it. That cost us about ten small parts the module had built in, and one more chip pin.

I think it was worth it. The panel sits flush and looks like the design instead of a screen stuck on a header. Lesson: don't trust the listing title to tell you what you're getting. Check the drawing in the datasheet before you order.

## The exploded view looked wrong
kind: Failure
date: Nov 29
status: done

The first exploded view on the site turned every part that wasn't in focus into a triangle wireframe. It just read as noise. The fix was to keep the focused part solid, turn the rest into glass, and follow the eleven callouts on the paper sketch.

If I did it again I'd start from the sketch order instead of trying to make the camera move look cool. Lesson: showing your design to someone who didn't build it means making one thing clear at a time, not showing everything at once.

## How we split the work
kind: Team
date: Nov 13 to 30
status: done

We split it by what each of us was already into. James researched which parts to get and which tools people use for a CAD and circuit workflow, and he's the one who recommended KiCad. CJ reviewed the site and the scripts and worked with us on the visuals. He also communicated really well at the start, which is what got us going. I did the 3D renders and the sketches, reviewed the layout, deployed the site, and made the close-up, see-through view that steps through the board's eleven parts.

We disagreed once about the screen and settled it by picking the cheaper panel that still fit the sketch. What I'd change is checking in more. A couple of times two of us were waiting on the same part decision and didn't know it.

## Learning circuits from ElectroBOOM
kind: Lesson
date: Nov 20
status: done

Before the videos I knew circuits were loops and that was about it. I couldn't have explained series and parallel in a way that would help me build something.

ElectroBOOM's basics series covers everything from the ground up: voltage and current, AC vs DC, resistors, what a circuit actually is, series and parallel, capacitors, inductors, Kirchhoff's laws, diodes, transistors and op-amps. He does it with jokes and things that spark, which made the whole thing more engaging.

What clicked for me was series and parallel. In series the current has one path, in parallel it splits. On our board the power path runs in series through the switch, and the chip, flash, screen and audio chip all sit in parallel on the 3.3 V rail.

The boost converter is the part I still don't fully get, especially how its switching raises the voltage. I'd like to understand inductors better next.

## Working with an AI assistant
kind: Lesson
date: Nov 13 to 30
status: done

Claude Code did a lot of the boring research. It searched parts with web connectors, checked stock and prices, wrote the scripts, and helped with this site. We made the 3D models.

The part it was weakest at was design taste and iterating on the 3D. It would take a pass that looked okay in the file but wrong in the render, and we had to tell it what to change. So the useful skill was knowing what we wanted, saying it clearly, and checking the result instead of trusting it.

Lesson: an AI is good at gathering and drafting, but someone still has to have the taste and check the work.
