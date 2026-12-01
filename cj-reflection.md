# ENGR 1000 Drum Machine: CJ's Reflection

By CJ

## Portfolio: Drum Machine

Our whole project lives on one site, https://drum.nicholassutin.com/, so the easiest way to show it is to scroll through it live. The page starts outside the board, takes it apart, and ends on how we made it. Top to bottom, it goes like this:

1. **The opening.** The title sits next to our rough work: the paper sketch, layouts A, B and B3, and the first render. That's where the design started. A "scroll to disassemble" prompt leads into the main part.
2. **Part by part.** As you scroll, the board comes apart and lights up the eleven callouts from the paper sketch one at a time: screen, flex slot, speaker, knobs, function keys, step keys, USB-C, 3.5 mm jack, power switch, mounting holes and LiPo. Whatever's in focus stays solid and the rest turns to glass. At the end it all goes back together on one 75 × 106 mm board.
3. **The circuit.** The spec, the 19 real parts we picked from JLCPCB's stock (about $13 a board) with their KiCad footprints, the block diagram, and the pin and power budget, which shows why we needed the 5 V boost (R1).
4. **Six layouts to scale.** A through B5, with B3 as the winner, then the KiCad test board where we ran every footprint through JLCPCB's design rules.
5. **Ten fixes before building.** R1 to R10. Each one got caught on paper or in KiCad and written down.
6. **Final renders.** The four finishes: Monolith, Signal, Silver and Graphite.
7. **Process.** Timelapses of the Blender modelling and of the site being built, the ElectroBOOM videos we learned from, and a timeline of all 17 work sessions.
8. **Reflections, growth and hours.** Our reflection entries, each of our growth statements, and the hours log at the very bottom, 31 hours in total.

## Professional skills I got better at

The big one for me was communication, especially early on. I wanted us to get moving fast, so in the first few days I made sure everyone knew who was doing what. That part went well. Where I slipped was the middle of the project. I stopped checking in as much, and a couple of times two of us were stuck waiting on the same part decision without realizing it. A quick check-in takes a minute. Waiting on each other cost us a lot more than that.

The other one was reviewing other people's work. I went through the site and the scripts, and I found out pretty fast that reviewing is its own skill, separate from building. A script can run without errors and still do the wrong thing, so you can't just trust that it ran. You have to look at what actually came out. That's basically what we figured out about using AI on this project too: it's great at gathering info and drafting, but somebody still has to check the work.

## Technical skills I got better at

Coming in, my understanding of circuits was pretty much "it's a loop." Now I can actually explain series and parallel. In series, the current only has one path. In parallel, it splits. You can see both on our board. Power runs in series through the switch, so flipping it cuts everything, while the chip, flash, screen and audio chip all share the 3.3 V rail in parallel.

I also got in the habit of reading the datasheet before anything gets drawn. The LEDs need at least 3.7 V, but a LiPo drops to about 3.0 V when it's nearly dead, which is why we added a 5 V boost converter and a level shifter. The other big lesson was not to trust a part just because it's listed. Our imported footprints looked fine and still failed review, and the screen we picked turned out to be a whole module, not the bare panel we thought we were getting. Catching that kind of thing on paper is a lot cheaper than catching it on a real board.

One thing I still don't totally get is how the boost converter's switching actually raises the voltage. Inductors are next on my list.

## Connections to coursework

Calculus 1 showed up in two places. The first is that same boost converter. The voltage across an inductor depends on how fast the current through it changes: V = L × di/dt, which is a derivative. When the converter's switch cuts the current off, the current changes really fast, so di/dt is big and the inductor's voltage jumps. That jump, added on top of the battery's voltage, is how 3 to 4 volts becomes 5. I can follow the math now, even if I still want to understand the circuit itself better.

The second is the motion on the site, which I reviewed. Nothing on it just teleports: the x-ray's camera and the timeline ease in and out. If you graph position over time, the slope of that curve is the speed. An ease-out starts steep and flattens to zero, so the camera slows into place instead of stopping dead. It's Calc 1 position and velocity, just on a screen instead of a car on a track.

## Skills I want to keep building

PCB design is the first one. I'd like to finish this board's schematic and route it in KiCad. I'm also curious about firmware, so I want to write the drum engine and test it in the Wokwi simulator. And I want to do something hands-on, like soldering a small kit, so I can see a real board come together instead of only working on a screen.

## Timeline and contributions

We mostly split the work by what each of us was already into. James handled the research: which parts to get and which tools people use for a CAD and circuit workflow, and he's the one who pointed us to KiCad. Nick did the 3D renders and the sketches, reviewed the layout, deployed the site, and built the see-through view that walks through the board's eleven parts. My part was reviewing the site and the scripts, working with them on the visuals, and getting everyone on the same page at the start so we could actually get going. We used Claude Code for a lot of the tedious research, like checking stock and prices, and for writing scripts. The 3D models we made ourselves.

Here's roughly how it went:

- **Nov 13:** Our first round of five ideas didn't excite anyone, so we did a second round. Out of fifteen ideas total, the drum machine stood out right away.
- **Nov 15:** We caught the LED voltage problem on paper and added the boost converter and level shifter.
- **Nov 17:** We drew six layouts to scale and picked B3.
- **Nov 20:** We learned circuit basics from ElectroBOOM. That's when series and parallel finally clicked for me.
- **Nov 21 to 22:** Three imported footprints failed review, so we swapped them for KiCad's checked versions.
- **Nov 22 to 24:** We switched from a screen module to a bare glass panel and redrew the sketch and 3D model around it.
- **Nov 29:** We rebuilt the exploded view so the part in focus stays solid and everything else turns to glass.

We only really disagreed once, about the screen, and we settled it by going with the cheaper panel that still fit the sketch. If I did it again, I'd check in more often, especially in the middle of the project.
