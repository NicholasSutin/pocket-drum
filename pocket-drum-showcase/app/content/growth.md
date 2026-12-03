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
status: done

Coming in, my understanding of circuits was pretty much "it's a loop," and I'd never designed one. I thought engineering was mostly the building part: you make the thing, and if it works, you're done. I expected this project to be about getting a circuit to work. I didn't expect most of it to be catching problems before anything got built, or how much of it would come down to keeping three people on the same page.

## How my understanding changed
status: done

The big one for me was communication, especially early on. I wanted us to get moving fast, so in the first few days I made sure everyone knew who was doing what. That part went well. Where I slipped was the middle of the project. I stopped checking in as much, and a couple of times two of us were stuck waiting on the same part decision without realizing it. A quick check-in takes a minute. Waiting on each other cost us a lot more than that.

I also learned that reviewing other people's work is its own skill, separate from building. I went through the site and the scripts, and a script can run without errors and still do the wrong thing, so you can't just trust that it ran. You have to look at what actually came out. That's basically what we figured out about using AI on this project too: it's great at gathering info and drafting, but somebody still has to check the work.

On the technical side, I can actually explain series and parallel now. In series, the current only has one path. In parallel, it splits. You can see both on our board. Power runs in series through the switch, so flipping it cuts everything, while the chip, flash, screen and audio chip all share the 3.3 V rail in parallel.

I also got in the habit of reading the datasheet before anything gets drawn. The LEDs need at least 3.7 V, but a LiPo drops to about 3.0 V when it's nearly dead, which is why we added a 5 V boost converter and a level shifter (R1). And I learned not to trust a part just because it's listed. Our imported footprints looked fine and still failed review (R5 to R7), and the screen we picked turned out to be a whole module, not the bare panel we thought we were getting (R8). Catching that kind of thing on paper is a lot cheaper than catching it on a real board.

## Connections to coursework
status: done

Calculus 1 showed up in two places. The first is the boost converter, the one part I still don't totally get. The voltage across an inductor depends on how fast the current through it changes: V = L × di/dt, which is a derivative. When the converter's switch cuts the current off, the current changes really fast, so di/dt is big and the inductor's voltage jumps. That jump, added on top of the battery's voltage, is how 3 to 4 volts becomes 5. I can follow the math now, even if I still want to understand the circuit itself better, starting with inductors.

The second is the motion on the site, which I reviewed. Nothing on it just teleports: the x-ray's camera and the timeline ease in and out. If you graph position over time, the slope of that curve is the speed. An ease-out starts steep and flattens to zero, so the camera slows into place instead of stopping dead. It's Calc 1 position and velocity, just on a screen instead of a car on a track.

## Skills I want to keep building
status: done

PCB design is the first one. I'd like to finish this board's schematic and route it in KiCad. I'm also curious about firmware, so I want to write the drum engine and test it in the Wokwi simulator. And I want to do something hands-on, like soldering a small kit, so I can see a real board come together instead of only working on a screen.

# James

## Where I started
status: done

Before ENGR 1000, I pictured engineers in a warehouse building complex machines all day, kind of like auto mechanics. I hadn't understood how much research, planning, validation and revision goes into designing a product before it can be manufactured.

Before this project, I had some experience with a Raspberry Pi Pico: programming the microcontroller, connecting external LEDs and buttons, and experimenting with sensors. That gave me some experience with electronics and basic embedded programming, but I had never designed a complete custom circuit board. Most of what I'd built relied on an existing development board.

Going into this project, I expected to learn more about circuit design, electronic components and the software engineers use to develop hardware. I underestimated how many constraints we'd have to work through before we even started the schematic. Designing the pocket drum showed me how different it is to design your own hardware instead of building on someone else's board.

## How my understanding changed
status: done

One of the biggest moments for us was finding the LED voltage problem. The LEDs need at least 3.7 V, but our lithium-polymer battery can drop to around 3.0 V, so near the end of a charge the lights could dim or stop working. At a normal charge everything looked fine. The problem only showed up at the low end of the battery's range. We caught it just by reading the minimum voltages in the datasheets, before anything was built, and fixed it by adding a 5 V boost converter and a logic-level shifter.

Another important moment was working out how many GPIO pins we had. Wiring all 23 buttons to their own pins would have used up most of the RP2350A's GPIO. Arranging them in a 5 by 5 matrix brought that down to ten pins. So instead of looking for a chip with more pins, we used the pins we had more efficiently.

A third moment was the footprint review in KiCad. The footprints we imported looked fine, but when we put them all on a test board and ran it through JLCPCB's design rules, three of them failed. The USB-C pads were only 0.10 mm apart, the knob's outline crossed over itself and the LED had no opening for its light. We switched to KiCad's own checked footprints and rechecked the 3D models from above and below.

## Connections to coursework
status: done

CSE 1010 – Introduction to Computing for Engineers

CSE 1010 taught me the basics of coding: loops, conditional statements, lists and functions. Those are the same pieces the Pocket Drum's firmware would be built from. A loop would keep scanning the button matrix to see which keys are pressed. A list could hold the steps of a drum pattern, and an if statement would check each step to decide whether a drum sound plays.

Calculus I

Calculus I introduced me to derivatives and how they describe rates of change. That's how the inductor in the boost converter works: the voltage across it depends on how quickly the current through it changes. That rate of change is a derivative, and it's what lets the converter step the battery up to 5 V.

ENGR 1000 – Orientation to Engineering

ENGR 1000 taught us that the design process is iterative, and this project went through a lot of rounds. We drew six layouts before picking B3, replaced the screen after finding out ours was a module and swapped three footprints after review.

We also used human-centered design by thinking about portability, cost and how the device would feel to use. In layouts A and B the two knobs were only 1 mm apart, which is too close for fingers. B3 moved them 52 mm apart and kept the speaker facing forward, toward the person playing it.

## Skills I want to keep building
status: done

I want to keep getting better at designing custom PCBs in KiCad.

I also want to learn more about microcontrollers and low-level programming, especially in C and C++. I plan to keep experimenting with the Raspberry Pi Pico and eventually move on to STM32 microcontrollers.

I'd also like more hands-on experience building, testing and debugging circuits. I plan to practice soldering and use breadboards to try out each part of a circuit before putting it on a PCB. I'd like to get more comfortable with the multimeters, oscilloscopes and other equipment at CoCreate too. Eventually, I want to get a custom PCB made, assemble it myself and see how close it comes to what I designed.
