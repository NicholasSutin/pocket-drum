<!--
Engineering growth statements (rubric: 20 points). Each person writes their
own, 1–2 pages (roughly 500 to 900 words), in their own voice.

How to write one:
  - "# " starts a person's statement; put your name after it.
  - "## " starts a part. Keep the four parts below: they are what the rubric
    grades (where you started, how your view changed, links to coursework,
    skills to keep building and how).
  - Under each "## ", the line "status: outline" puts an orange "Outline"
    tag beside the part's heading. Change it to "status: done" once it's your words.
  - Blank lines split paragraphs. Lines starting with "- " become a list.
  - Each "# " block is one tab on the site, in this order: Nick, CJ, James.
-->

# Nick

## Where I started
status: done

Before ENGR 1000 I thought engineering was mostly math and parts research. I'd never designed a circuit. The only electronic thing I'd made was a minimal AC propeller that pushed a car in one direction.

My expectations kept changing as we pivoted between ideas, ways of presenting it, research findings and versions of the design. At first I expected to make something CoCreate could use. I'm glad we ended up with something that appeals more to students.

## How my understanding changed
status: done

Two moments changed how I think. Drawing the layouts to scale on Nov 17 showed that layouts A and B put the knobs 1 mm apart, which no finger could use (R2). The hard part of a layout isn't making it look good, it's making it work in a hand. Then the screen we'd listed turned out to be a module, not a bare panel (R8). Redrawing the 3D model around the real one showed its flex cable had to fold back under the screen, or it would land on a knob's pins (R10). A 3D model isn't just a picture of a design. It's a way to check one.

Engineering is trade-offs. We gave up some sleekness and thinness for cheaper parts and a simpler layout we could realistically model in time, like choosing B3 over the bolder B2 Slim. The screen went the other way: about ten extra small parts for a panel that sits flush.

Real constraints shaped the design. Some parts are barely in stock (the screen had 228 left on Dec 1), so we named a backup. Datasheets set hard limits: the LEDs need 3.7 V and a LiPo sags to 3.0 V, so we added a 5 V boost (R1). JLCPCB's design rules rejected three imported footprints, so we swapped them for KiCad's (R5 to R7).

Keeping a log was a bit tedious. It made me set aside specific times to focus, which was good for deep work but not ideal for someone with my lifestyle.

## Connections to coursework
status: done

Discrete Systems (CSE 2500) helped me follow the pin budget: wiring 23 buttons as a 5 by 5 grid takes 10 pins instead of 23. Calculus 2 showed up in battery life, which is current added up over time, the area under a curve. Physics 1's conservation of energy explains the 5 V boost: it can't create energy, so it draws extra current from the battery. Most of the electrical side we learned from YouTube: ElectroBOOM for circuits, and tutorials for KiCad and Blender.

From ENGR 1000 we used human-centered design: something fun and harmless, cheap (about $13 in main parts) and customizable, with a bare-board version that saves material. We also used the class's collaboration principles and planned by working backwards from the rubric.

Next I want to take Robotics, Physics 2 (to finally understand the inductors and the boost converter) and a machining or circuits course.

## Skills I want to keep building
status: done

- KiCad: finish the schematic and route the board, using KiCad's documentation, tutorials, plugins and scripts.
- Blender renders: keep working through YouTube tutorials and render each new version of the board.
- 3D on the web: study React Three Fiber and three.js examples and rebuild small scenes myself.
- Speaker simulation: model the speaker behind its grille to hear roughly how it might sound.
- Soldering: start with a small kit, then put this board together.

# CJ

## Where I started
status: outline

- What did you think engineering was before ENGR 1000?
- Had you designed a circuit, or anything electronic, before this project?
- What did you expect this project to be like?

## How my understanding changed
status: outline

- Pick two or three moments from the timeline that changed how you think. For example: finding the LED voltage problem on paper (R1), choosing B3 by drawing to scale (R2), footprints that looked right but failed review (R4 to R7).
- Engineering as trade-offs: what did you give up for what?
- Real constraints: parts in stock, datasheets, design rules. How did they shape the design?
- Documenting as you go: did keeping a log change how you worked?

## Connections to coursework
status: outline

- Name specific courses, not just "my classes": [course name] taught me [idea], and it showed up when [moment in this project].
- Which ideas from ENGR 1000 itself did you use?
- What do you now want to take a course in because of this project?

## Skills I want to keep building
status: outline

- Name two or three skills, each with how you'll build it. For example:
- PCB design: finish this board's schematic and route it in KiCad.
- Firmware: write the drum engine and try it in the Wokwi simulator.
- Hands-on: solder a small kit to see a real board come together.

# James

## Where I started
status: outline

- What did you think engineering was before ENGR 1000?
- Had you designed a circuit, or anything electronic, before this project?
- What did you expect this project to be like?

## How my understanding changed
status: outline

- Pick two or three moments from the timeline that changed how you think. For example: finding the LED voltage problem on paper (R1), choosing B3 by drawing to scale (R2), footprints that looked right but failed review (R4 to R7).
- Engineering as trade-offs: what did you give up for what?
- Real constraints: parts in stock, datasheets, design rules. How did they shape the design?
- Documenting as you go: did keeping a log change how you worked?

## Connections to coursework
status: outline

- Name specific courses, not just "my classes": [course name] taught me [idea], and it showed up when [moment in this project].
- Which ideas from ENGR 1000 itself did you use?
- What do you now want to take a course in because of this project?

## Skills I want to keep building
status: outline

- Name two or three skills, each with how you'll build it. For example:
- PCB design: finish this board's schematic and route it in KiCad.
- Firmware: write the drum engine and try it in the Wokwi simulator.
- Hands-on: solder a small kit to see a real board come together.
