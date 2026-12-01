// Builds the Pocket Drum presentation deck (ENGR 1000, Engineering Experience Track).
//   NODE_PATH=<dir with pptxgenjs> node build_deck.js <img-dir> <out.pptx> <apply_theme.js>
// Fifteen short slides, one idea each, for a 4:35 talk shared by Nick, CJ and James.
// Who speaks, and for how long, is only in the speaker notes; the slides carry no labels, footers or R-numbers.
// The portfolio part is a live walk through https://drum.nicholassutin.com/.

const path = require("path");
const pptxgen = require("pptxgenjs");

const IMG = path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3]);
const { applyTheme } = require(path.resolve(process.argv[4]));
const img = (name) => path.join(IMG, `${name}.jpg`);
const URL = "https://drum.nicholassutin.com/";

// The site's palette: paper, ink, orange, the 3D stage, and its greys.
const THEME = {
  name: "Pocket Drum",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "171716", // ink
    lt1: "FFFFFF",
    dk2: "0C0D0F", // 3D stage
    lt2: "E8E7E1", // paper
    accent1: "F04A16", // orange
    accent2: "6C6B66", // label grey
    accent3: "C9C7BF", // rule
    accent4: "F6F5F0", // card
    accent5: "A8A7A0", // grey on dark
    accent6: "55544F", // body grey
    hlink: "F04A16",
    folHlink: "C43D12",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 × 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Pocket Drum: Engineering Experience Track Presentation";
pres.author = "Nick, CJ and James";
pres.subject = "ENGR 1000";
const C = pres.SchemeColor;
const INK = C.text1, STAGE = C.text2, WHITE = C.background1, PAPER = C.background2;
const ORANGE = C.accent1, LABEL = C.accent2, RULE = C.accent3, CARD = C.accent4, DIMLIGHT = C.accent5, BODY = C.accent6;

const W = 13.333, H = 7.5, M = 0.6, CW = W - 2 * M; // content width 12.133
const SPLIT = 5.625; // image-left slides: the picture fills 0 to SPLIT

// ---- Layouts --------------------------------------------------------------------------------
const title = (color, x = M, w = CW) => ({ placeholder: { options: { name: "title", type: "title", x, y: 0.6, w, h: 0.8,
  fontSize: 36, bold: true, color, margin: 0, valign: "top", align: "left" }, text: "" } });

pres.defineSlideMaster({ title: "COVER", background: { color: STAGE }, objects: [] });
pres.defineSlideMaster({ title: "CONTENT", background: { color: PAPER },
  objects: [title(INK)] });
const RX = SPLIT + 0.6; // text column of the image-left layout
pres.defineSlideMaster({ title: "IMAGE LEFT", background: { color: PAPER },
  objects: [title(INK, RX, W - M - RX)] });

// ---- Helpers --------------------------------------------------------------------------------
// Orange pill, like the site's date pills. Widths are estimated from the character count.
const pillWidth = (t, fontSize) => t.length * fontSize * 0.0105 + 0.36;
function pill(slide, t, { x, y, right = false, h = 0.32, fontSize = 11, fill = ORANGE, color = WHITE, name }) {
  const w = pillWidth(t, fontSize);
  slide.addText(t, {
    shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: h / 2, isTextBox: true, objectName: name ?? `Pill ${t}`,
    x: right ? x - w : x, y, w, h, fill: fill ? { color: fill } : undefined, line: fill ? undefined : { color: ORANGE, width: 1 },
    color, fontSize, bold: true, charSpacing: 1, align: "center", valign: "middle", margin: 0,
  });
}
const text = (slide, t, opts) => slide.addText(t, { isTextBox: true, margin: 0, valign: "top", ...opts });
const card = (slide, x, y, w, h, name, extra = {}) =>
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: CARD }, line: { type: "none" }, objectName: name, ...extra });
const smallCaps = (slide, t, opts) => text(slide, t, { h: 0.25, fontSize: 11, bold: true, color: LABEL, charSpacing: 2, ...opts });
// Short bullets, 20 pt, with room between them.
const bullets = (slide, items, opts) => text(slide, items.map((t, i) => ({ text: t, options: {
  bullet: { indent: 18 }, breakLine: i < items.length - 1, paraSpaceAfter: 14 } })),
  { fontSize: 20, color: INK, ...opts });
// A block in a diagram: a name, and a small caption under it only when one is given.
function block(slide, x, y, w, h, head, sub, { hot = false, name } = {}) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: hot ? ORANGE : WHITE },
    line: { color: hot ? ORANGE : INK, width: 1.25 }, objectName: name ?? `Block ${head}` });
  if (!sub) {
    text(slide, head, { x: x + 0.2, y, w: w - 0.4, h, fontSize: 20, bold: true, color: hot ? WHITE : INK, valign: "middle", objectName: `Block name ${head}` });
    return;
  }
  text(slide, head, { x: x + 0.2, y: y + 0.2, w: w - 0.4, h: 0.4, fontSize: 20, bold: true, color: hot ? WHITE : INK, objectName: `Block name ${head}` });
  text(slide, sub, { x: x + 0.2, y: y + 0.66, w: w - 0.4, h: 0.3, fontSize: 10, bold: true, charSpacing: 1,
    color: hot ? WHITE : LABEL, objectName: `Block caption ${head}` });
}
const arrow = (slide, x, y, w, h, name) => slide.addShape(pres.shapes.LINE, { x, y, w, h,
  line: { color: INK, width: 1.5, endArrowType: "triangle" }, objectName: name });
const wire = (slide, x, y, w, h, name) => slide.addShape(pres.shapes.LINE, { x, y, w, h, line: { color: INK, width: 1.5 }, objectName: name });
const notes = (slide, lines) => slide.addNotes(lines.join("\n"));

// ---- 1. Title -------------------------------------------------------------------------------
pres.addSection({ title: "Opening" });
function coverSlide(sectionTitle) {
  const s = pres.addSlide({ masterName: "COVER", sectionTitle });
  s.addImage({ path: img("cover"), x: 5.75, y: 0, w: W - 5.75, h: H, sizing: { type: "cover", w: W - 5.75, h: H },
    altText: "The Pocket Drum board, assembled, from the site's part-by-part view", objectName: "Board render" });
  return s;
}
{
  const s = coverSlide("Opening");
  text(s, [
    { text: "Pocket", options: { color: PAPER, breakLine: true } },
    { text: "Drum", options: { color: ORANGE } },
  ], { x: M - 0.05, y: 1.6, w: 5.3, h: 2.6, fontSize: 96, bold: true, fontFace: "+mj-lt", lineSpacingMultiple: 0.86, objectName: "Title" });
  text(s, "A drum machine circuit board that fits in a pocket.", { x: M, y: 4.4, w: 4.9, h: 0.8, fontSize: 20, color: PAPER, objectName: "Subtitle" });
  text(s, "Nick, CJ and James", { x: M, y: 5.55, w: 4.9, h: 0.35, fontSize: 16, bold: true, color: PAPER, objectName: "Team" });
  text(s, [{ text: "drum.nicholassutin.com", options: { hyperlink: { url: URL } } }],
    { x: M, y: 5.95, w: 4.9, h: 0.35, fontSize: 16, bold: true, color: ORANGE, objectName: "Site link" });
  notes(s, [
    "RUN OF SHOW (target 4:35; the window is 4:00 to 5:00)",
    "1 Title: Nick 0:10",
    "2-5 How it works: CJ 0:20, James 0:20, CJ 0:20, James 0:15",
    "6 Portfolio, live on the site: Nick 0:40",
    "7-8 Timeline and who did what: CJ 0:20, CJ 0:15",
    "9-10 Technical decisions: James 0:20, Nick 0:20",
    "11-13 Growth: Nick 0:20, CJ 0:20, James 0:20",
    "14 Open questions: James 0:15",
    "15 Questions: everyone",
    "Speaking time: Nick 1:30, CJ 1:35, James 1:30.",
    "",
    "BEFORE CLASS: open drum.nicholassutin.com in a browser tab and scroll once to the bottom, so the 3D model and the videos are loaded. Keep this deck open too.",
    "",
    "NICK: \"We're Nick, CJ and James. We designed Pocket Drum, a drum machine circuit board about the size of a phone. Nothing was built: every part is real and in stock, about $13 a board, and it's designed to the board maker's rules. First, how it works.\"",
  ]);
}

// ---- 2–5. How it works ----------------------------------------------------------------------
pres.addSection({ title: "How it works" });

// 2. Make a beat: the top view, with numbered markers on the keys the steps name.
{
  const s = pres.addSlide({ masterName: "IMAGE LEFT", sectionTitle: "How it works" });
  s.addImage({ path: img("h-top"), x: 0, y: 0, w: SPLIT, h: H, altText: "The board from above: screen, speaker, two knobs, SOUND, PATTERN and BPM keys, 16 numbered step keys, and FX, SHIFT, WRITE and PLAY",
    objectName: "Board from above" });
  s.addText("Make a beat in 16 steps", { placeholder: "title" });
  const PX = SPLIT / 1200; // inches per pixel of the 1200 × 1600 render
  const marks = [[1, 427, 552], [2, 254, 853], [3, 862, 1372]]; // above SOUND, on step 1, beside PLAY
  marks.forEach(([n, px, py]) => {
    const d = 0.46;
    s.addText(String(n), { shape: pres.shapes.OVAL, isTextBox: true, x: px * PX - d / 2, y: py * PX - d / 2, w: d, h: d,
      fill: { color: ORANGE }, line: { color: WHITE, width: 2 }, color: WHITE, fontSize: 16, bold: true, align: "center", valign: "middle", margin: 0,
      objectName: `Marker ${n}` });
  });
  ["Press SOUND to pick a drum", "Tap the steps where it hits", "Press PLAY to loop the beat"].forEach((head, i) => {
    const y = 2.3 + i * 1.1;
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, isTextBox: true, x: RX, y, w: 0.46, h: 0.46, fill: { color: ORANGE },
      color: WHITE, fontSize: 16, bold: true, align: "center", valign: "middle", margin: 0, objectName: `Step ${i + 1} number` });
    text(s, head, { x: RX + 0.7, y: y - 0.02, w: 5.6, h: 0.45, fontSize: 24, bold: true, color: INK, objectName: `Step ${i + 1}` });
  });
  notes(s, [
    "CJ (0:20). This is how it's designed to work; the firmware isn't written yet.",
    "\"You press SOUND to pick a drum, like the kick. You tap the steps where it should hit, and they light up. Then you press PLAY, and it loops through all 16 steps, which is one bar of music. The knobs change the sound's pitch and decay, and the screen shows the tempo and the pattern.\"",
  ]);
}

// 3. How it makes a sound: keys → brain → audio chip → speaker, with memory feeding the brain.
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "How it works" });
  s.addText("How it makes a sound", { placeholder: "title" });
  const BW = 2.55, BH = 1.1, GAP = 0.55, X0 = M + (CW - (4 * BW + 3 * GAP)) / 2, ROW = 3.55;
  const chain = [["Keys"], ["Brain"], ["Audio chip"], ["Speaker"]];
  chain.forEach(([head, sub], i) => {
    const x = X0 + i * (BW + GAP);
    block(s, x, ROW, BW, BH, head, sub, { hot: i === 1 });
    if (i < chain.length - 1) arrow(s, x + BW + 0.06, ROW + BH / 2, GAP - 0.12, 0, `Arrow ${head}`);
  });
  const BX = X0 + BW + GAP; // the brain's column
  block(s, BX, 1.95, BW, BH, "Memory");
  arrow(s, BX + BW / 2, 1.95 + BH + 0.06, 0, ROW - 1.95 - BH - 0.12, "Arrow Memory");
  text(s, "On every step, the brain plays that drum's sound from memory.", { x: M, y: 5.25, w: CW, h: 0.5, fontSize: 22, color: INK, align: "center", objectName: "Summary" });
  notes(s, [
    "JAMES (0:20): \"Every button and knob goes to the brain, an RP2350A chip, the same family as the Raspberry Pi Pico 2. The drum sounds live on a 16 MB memory chip, because the brain has no storage of its own. On each step, the brain reads that drum's sound from memory and streams it to the audio chip, which turns the numbers into sound for the speaker or the headphone jack.\"",
    "",
    "If asked why this chip: it does decimal maths in hardware, which is most of what drum sounds are, for about 20 cents more than the older RP2040.",
  ]);
}

// 4. How it's powered: USB-C → charger → battery → switch, then 3.3 V and a 5 V boost.
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "How it works" });
  s.addText("How it's powered", { placeholder: "title" });
  const BW = 1.95, BH = 1.1, GAP = 0.42, TOP = 1.95, BOT = 3.65, ROW = (TOP + BOT) / 2;
  const chain = [["USB-C"], ["Charger"], ["Battery"], ["Switch"]];
  chain.forEach(([head, sub], i) => {
    const x = M + i * (BW + GAP);
    block(s, x, ROW, BW, BH, head, sub);
    if (i < chain.length - 1) arrow(s, x + BW + 0.05, ROW + BH / 2, GAP - 0.1, 0, `Arrow ${head}`);
  });
  const SW = M + 4 * BW + 3 * GAP, BUS = SW + 0.4, SX = BUS + 0.38, SPW = W - M - SX;
  wire(s, SW, ROW + BH / 2, BUS - SW, 0, "Wire to the split");
  wire(s, BUS, TOP + BH / 2, 0, BOT - TOP, "Split");
  arrow(s, BUS, TOP + BH / 2, SX - BUS - 0.05, 0, "Arrow 3.3 V");
  arrow(s, BUS, BOT + BH / 2, SX - BUS - 0.05, 0, "Arrow 5 V");
  block(s, SX, TOP, SPW, BH, "3.3 V", "CHIPS AND SCREEN");
  block(s, SX, BOT, SPW, BH, "5 V boost", "LIGHTS AND SPEAKER", { hot: true });
  text(s, [{ text: "Why 5 V?  ", options: { bold: true, color: ORANGE } },
    { text: "The step lights need 3.7 V. A battery near empty gives only 3.0 V." }],
    { x: M, y: 5.45, w: CW, h: 0.5, fontSize: 22, color: INK, objectName: "Why 5 V" });
  notes(s, [
    "CJ (0:20): \"USB-C charges the battery through the charger chip. The battery runs through the on/off switch. That part is in series, so the switch cuts everything. Then the power splits in parallel: 3.3 volts for the chips and screen, and a boost up to 5 volts for the lights and speaker. Why boost? The step lights need at least 3.7 volts, but a LiPo sags to about 3.0 volts when it's nearly empty. We caught that on paper, before anything was built.\"",
    "",
    "If asked how a boost works (from your reflection): \"An inductor's voltage is V = L × di/dt. The converter switches the current off very fast, so di/dt is big and the inductor's voltage jumps. That jump, on top of the battery, is how 3 to 4 volts becomes 5.\"",
  ]);
}

// 5. 23 buttons on 10 pins: the key grid.
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "How it works" });
  s.addText("23 buttons on 10 pins", { placeholder: "title" });
  const P = 0.82, GX = 1.25, GY = 2.25, K = 0.4, LIVE = 2; // pitch, first node, key size, the row being checked
  for (let r = 0; r < 5; r++) wire(s, GX - 0.45, GY + r * P, 4 * P + 0.9, 0, `Row ${r + 1}`);
  for (let c = 0; c < 5; c++) wire(s, GX + c * P, GY - 0.45, 0, 4 * P + 0.9, `Column ${c + 1}`);
  s.addShape(pres.shapes.LINE, { x: GX - 0.45, y: GY + LIVE * P, w: 4 * P + 0.9, h: 0, line: { color: ORANGE, width: 3.5 }, objectName: "Row being checked" });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const empty = r === 0 && c >= 3; // 25 spots, 23 keys
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: GX + c * P - K / 2, y: GY + r * P - K / 2, w: K, h: K, rectRadius: 0.06,
      fill: { color: empty ? PAPER : WHITE }, line: { color: empty ? RULE : INK, width: 1.25, dashType: empty ? "dash" : "solid" },
      objectName: empty ? `Spare spot ${c + 1}` : `Key ${r + 1}-${c + 1}` });
  }
  smallCaps(s, "BEING CHECKED", { x: GX + 4 * P + 0.55, y: GY + LIVE * P - 0.13, w: 1.8, color: ORANGE, objectName: "Row label" });
  text(s, "5 rows + 5 columns = 10 pins", { x: 7.2, y: 2.0, w: W - M - 7.2, h: 0.55, fontSize: 26, bold: true, color: INK, objectName: "Sum" });
  bullets(s, ["The brain checks one row at a time.", "A diode on each key stops false presses.", "All 16 step lights share one data wire."],
    { x: 7.2, y: 2.9, w: W - M - 7.2, h: 2.2, objectName: "Points" });
  notes(s, [
    "JAMES (0:15): \"We have 23 buttons but only 30 pins on the chip. So the buttons sit on a grid of 5 rows and 5 columns, which is 10 pins. The brain switches on one row at a time and reads which columns answer, so fast it feels instant. A diode on each button lets you hold two at once without ghost presses. And the 16 step lights are addressable, so they all share one data wire.\"",
    "",
    "If asked: 22 of the chip's 30 pins are used.",
  ]);
}

// ---- 6. Portfolio ---------------------------------------------------------------------------
pres.addSection({ title: "Portfolio" });
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Portfolio" });
  s.addText("Our portfolio is a website", { placeholder: "title" });
  const IW = 7.6, IH = IW / 1.6, IY = 1.95;
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: IY, w: IW, h: IH, fill: { color: STAGE }, line: { color: RULE, width: 0.75 },
    shadow: { type: "outer", color: "000000", opacity: 0.15, blur: 8, offset: 3, angle: 90 }, objectName: "Screenshot frame" });
  s.addImage({ path: img("p-overview"), x: M, y: IY, w: IW, h: IH, altText: "The site's part-by-part view: the board with the paper sketch's eleven numbered callouts",
    objectName: "Site screenshot" });
  const TX = M + IW + 0.5, TW = W - M - TX;
  bullets(s, ["Rough sketches", "Part by part, in 3D", "Every session, logged"], { x: TX, y: IY, w: TW, h: 2.0, objectName: "Stops" });
  text(s, [{ text: "drum.nicholassutin.com", options: { hyperlink: { url: URL } } }],
    { x: TX, y: IY + IH - 0.4, w: TW, h: 0.4, fontSize: 20, bold: true, color: ORANGE, objectName: "Site link" });
  notes(s, [
    "NICK (0:40). SWITCH TO THE BROWSER TAB.",
    "- Top of the page: \"This is where it started: the paper sketch, layouts drawn to scale, and the first render.\"",
    "- Scroll into Part by part: \"Scrolling walks through the paper sketch's eleven numbered callouts. The part in focus stays solid and the rest turns to glass.\" Stop at Screen and Knobs, and drag the model once to show it turns.",
    "- Click PROCESS in the header: \"And everything we did is logged here: the timeline, our reflections, our growth statements and the hours.\"",
    "SWITCH BACK TO THE SLIDES.",
    "",
    "If the site won't load: this screenshot is the part-by-part view. Describe it and move on.",
    "If asked how the 3D model was made: in Blender, built by a Python script from the parts' real sizes, with Claude Code's help.",
  ]);
}

// ---- 7–8. Timeline and contributions --------------------------------------------------------
pres.addSection({ title: "Timeline and contributions" });
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Timeline and contributions" });
  s.addText("31 hours over 17 sessions", { placeholder: "title" });
  const STEPS = [
    ["NOV 13", "15 ideas"],
    ["NOV 15", "Real parts chosen"],
    ["NOV 17", "Layouts to scale"],
    ["NOV 18–19", "3D model"],
    ["NOV 21–22", "Into KiCad"],
    ["NOV 24", "Real screen fitted"],
    ["NOV 27", "Website begins"],
    ["NOV 29–30", "3D x-ray view"],
  ];
  const STEP = CW / STEPS.length, LINE_Y = 4.0;
  s.addShape(pres.shapes.LINE, { x: M + 0.16, y: LINE_Y, w: CW - 0.16, h: 0, line: { color: INK, width: 1.25 }, objectName: "Timeline line" });
  STEPS.forEach(([date, what], i) => {
    const x = M + i * STEP;
    pill(s, date, { x, y: LINE_Y - 0.72, fontSize: 10, h: 0.3, name: `Date ${date}` });
    s.addShape(pres.shapes.OVAL, { x: x + 0.08, y: LINE_Y - 0.08, w: 0.16, h: 0.16, fill: { color: ORANGE }, line: { color: PAPER, width: 1.5 }, objectName: `Dot ${date}` });
    text(s, what, { x, y: LINE_Y + 0.28, w: STEP - 0.15, h: 0.9, fontSize: 18, bold: true, color: INK, objectName: `Milestone ${date}` });
  });
  notes(s, [
    "CJ (0:20): \"We started on Nov 13 with fifteen ideas. On the 15th we chose real parts, and caught the LED voltage problem on paper. On the 17th we drew six layouts to scale. Then the 3D model, KiCad on the 21st and 22nd, the real screen fitted on the 24th, the website from the 27th, and the part-by-part view at the end. 31 hours over 17 sessions.\"",
  ]);
}
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Timeline and contributions" });
  s.addText("Who did what", { placeholder: "title" });
  const PEOPLE = [
    ["James", "Picked the parts and the tools. Recommended KiCad."],
    ["CJ", "Got us started. Reviewed the site and the scripts."],
    ["Nick", "Sketches, 3D renders and the part-by-part view."],
  ];
  const PW = (CW - 2 * 0.3) / 3, Y = 2.2, CH = 2.45;
  PEOPLE.forEach(([name, did], i) => {
    const x = M + i * (PW + 0.3);
    card(s, x, Y, PW, CH, `Card ${name}`);
    text(s, name, { x: x + 0.3, y: Y + 0.3, w: PW - 0.6, h: 0.55, fontSize: 30, bold: true, color: INK, objectName: `Name ${name}` });
    text(s, did, { x: x + 0.3, y: Y + 1.05, w: PW - 0.6, h: 1.2, fontSize: 20, color: INK, objectName: `Contribution ${name}` });
  });
  text(s, "Claude Code, an AI assistant, helped with research, scripts and the site's code.",
    { x: M, y: Y + CH + 0.35, w: CW, h: 0.35, fontSize: 16, color: BODY, objectName: "AI note" });
  notes(s, [
    "CJ (0:15). From your reflection: \"We split the work by what each of us was already into. James handled the research, which parts and which tools, and he pointed us to KiCad. Nick did the sketches, the 3D renders and the see-through view, and deployed the site. I reviewed the site and the scripts and got everyone on the same page at the start. Claude Code, an AI assistant, helped with the tedious research and the code.\"",
  ]);
}

// ---- 9–10. Technical decisions --------------------------------------------------------------
pres.addSection({ title: "Technical decisions" });
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Technical decisions" });
  s.addText("Why KiCad", { placeholder: "title" });
  const IW = 6.6, IH = IW / 1.7, IY = 1.95;
  s.addImage({ path: img("t-kicad"), x: M, y: IY, w: IW, h: IH, altText: "KiCad's 3D view of a test board holding every footprint", objectName: "KiCad test board" });
  const TX = M + IW + 0.5;
  bullets(s, ["Free, and used for real boards", "Checks every part against the board maker's rules", "Caught 3 bad imported parts"],
    { x: TX, y: IY + 0.1, w: W - M - TX, h: 3.4, objectName: "Reasons" });
  notes(s, [
    "JAMES (0:20). In your own words: why you recommended KiCad, and what else you looked at.",
    "Then the challenge: \"Three parts we imported from the parts store had footprints that broke the board maker's rules. The USB-C pads were 0.10 mm apart where black solder mask needs 0.13 mm, a knob's outline crossed itself, and the step light had no hole to shine through. KiCad caught them, and we swapped in KiCad's own.\"",
  ]);
}
{
  const s = pres.addSlide({ masterName: "IMAGE LEFT", sectionTitle: "Technical decisions" });
  s.addImage({ path: img("t-screen"), x: 0, y: 0, w: SPLIT, h: H, sizing: { type: "cover", w: SPLIT, h: H },
    altText: "Close-up render of the screen: bare glass with its orange flex ribbon", objectName: "Screen close-up" });
  s.addText("Why a bare screen", { placeholder: "title" });
  bullets(s, ["The \"panel\" we listed was really a 27 × 28 mm module", "A bare glass panel sits flush with the board", "Its ribbon folds under the screen, clear of the knob"],
    { x: RX, y: 2.05, w: W - M - RX, h: 3.6, objectName: "Reasons" });
  notes(s, [
    "NICK (0:20). From your growth statement: \"The screen we'd listed turned out to be a module, not a bare panel. The bare panel sits flush, for about ten extra small parts and one more chip pin. Redrawing the 3D model around it showed its ribbon had to fold back under the screen, or it would land on a knob's pins. A 3D model isn't just a picture of a design. It's a way to check one.\"",
  ]);
}

// ---- 11–13. Growth --------------------------------------------------------------------------
pres.addSection({ title: "Growth" });
const GROWTH = [
  { name: "Nick", time: "0:20",
    pro: ["Time management", "Keeping a log made me block out focused work sessions."],
    tech: ["Drawing to scale", "Layouts A and B left 1 mm between the knob caps. B3 fixed it."],
    next: "Finish the schematic and route the board in KiCad.",
    notes: "NICK (0:20). From your growth statement. Time management: \"Keeping a log was a bit tedious, but it made me set aside specific times to focus, which was good for deep work.\" Drawing to scale: \"Drawing the layouts to scale on Nov 17 showed that layouts A and B left 1 mm between the knob caps, which no finger could use. The hard part of a layout isn't making it look good, it's making it work in a hand.\" Next: \"Finish the schematic and route the board in KiCad.\"" },
  { name: "CJ", time: "0:20",
    pro: ["Communication", "I got us moving early, then stopped checking in mid-project."],
    tech: ["Series and parallel", "The switch is in series and cuts everything. The chips share 3.3 V in parallel."],
    next: "Route this board, write the firmware in Wokwi, then solder a kit.",
    notes: "CJ (0:20). From your reflection. Communication: \"In the first few days I made sure everyone knew who was doing what. Where I slipped was the middle: a couple of times two of us were stuck waiting on the same part decision. A quick check-in takes a minute.\" Series and parallel: \"Power runs in series through the switch, so flipping it cuts everything, while the chips all share the 3.3 V rail in parallel.\" Next: \"Route this board in KiCad, write the drum engine in Wokwi, and solder a small kit.\"" },
  { name: "James", time: "0:20", todo: true,
    pro: ["To fill in", "James: one professional skill, and the moment it showed up."],
    tech: ["To fill in", "James: one technical skill, and the moment it showed up."],
    next: "James: one skill to keep building, and how.",
    notes: "JAMES (0:20). Your growth statement on the site is still an outline. Pick one professional skill and one technical skill, and the moment each showed up (your parts and tools research, recommending KiCad). Then one skill you'll keep building, and how. Put the same words on this slide so it matches what you say." },
];
GROWTH.forEach((p) => {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Growth" });
  s.addText(`${p.name}: what I got better at`, { placeholder: "title" });
  const CWD = (CW - 0.3) / 2, Y = 2.2, CH = 2.75;
  [["PROFESSIONAL", p.pro], ["TECHNICAL", p.tech]].forEach(([kind, [skill, moment]], i) => {
    const x = M + i * (CWD + 0.3);
    card(s, x, Y, CWD, CH, `${kind} card`, p.todo ? { line: { color: ORANGE, width: 1.25, dashType: "dash" } } : {});
    smallCaps(s, kind, { x: x + 0.35, y: Y + 0.35, w: CWD - 0.7, objectName: `${kind} label` });
    text(s, skill, { x: x + 0.35, y: Y + 0.75, w: CWD - 0.7, h: 0.6, fontSize: 30, bold: true, italic: !!p.todo, color: p.todo ? ORANGE : INK, objectName: `${kind} skill` });
    text(s, moment, { x: x + 0.35, y: Y + 1.5, w: CWD - 0.7, h: 1.0, fontSize: 20, italic: !!p.todo, color: p.todo ? ORANGE : BODY, objectName: `${kind} moment` });
  });
  smallCaps(s, "NEXT", { x: M, y: Y + CH + 0.45, w: 1.0, color: ORANGE, objectName: "Next label" });
  text(s, p.next, { x: M + 1.0, y: Y + CH + 0.39, w: CW - 1.0, h: 0.4, fontSize: 20, italic: !!p.todo, color: p.todo ? ORANGE : INK, objectName: "Next" });
  notes(s, [p.notes]);
});

// ---- 14–15. Close ---------------------------------------------------------------------------
pres.addSection({ title: "Close" });
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Close" });
  s.addText("Two questions we can't answer yet", { placeholder: "title" });
  const QW = (CW - 0.3) / 2, Y = 2.2, CH = 2.75;
  [["Will 1.5 mm buttons feel good to drum on?", "Print the layout at full size and test it with our fingers."],
   ["Should headphones mute the speaker?", "Only if the headphone jack has a detect pin. Its datasheet will say."]].forEach(([q, how], i) => {
    const x = M + i * (QW + 0.3);
    card(s, x, Y, QW, CH, `Question ${i + 1} card`);
    text(s, q, { x: x + 0.35, y: Y + 0.35, w: QW - 0.7, h: 1.0, fontSize: 26, bold: true, color: INK, objectName: `Question ${i + 1}` });
    smallCaps(s, "HOW WE'D FIND OUT", { x: x + 0.35, y: Y + 1.5, w: QW - 0.7, color: ORANGE, objectName: `Question ${i + 1} label` });
    text(s, how, { x: x + 0.35, y: Y + 1.85, w: QW - 0.7, h: 0.75, fontSize: 18, color: BODY, objectName: `Question ${i + 1} test` });
  });
  text(s, "Not done yet: the schematic, the firmware, and a real board.", { x: M, y: Y + CH + 0.4, w: CW, h: 0.4, fontSize: 20, color: INK, objectName: "Not done yet" });
  notes(s, [
    "JAMES (0:15): \"Two things we can't answer yet. Will 1.5 mm buttons feel good to drum on? We'd print the layout at full size and test it with our fingers. And should plugging in headphones mute the speaker? Only if the jack has a detect pin, and its datasheet will tell us. We also haven't wired the schematic, written the firmware or built a real board yet. Thanks.\"",
  ]);
}
{
  // A Cycles render with a transparent background (../pocket-drum/3d/render_transparent.py), trimmed to the board.
  const s = pres.addSlide({ masterName: "COVER", sectionTitle: "Close" });
  const RH = 6.2, RW = RH * 1678 / 1430;
  s.addImage({ path: path.join(IMG, "q-render.png"), x: W - 0.3 - RW, y: (H - RH) / 2, w: RW, h: RH,
    altText: "Render of the Pocket Drum in the graphite finish: dark lid, light keys, a white and an orange knob", objectName: "Board render" });
  text(s, "Questions?", { x: M - 0.05, y: 2.6, w: 5.1, h: 1.2, fontSize: 60, bold: true, color: ORANGE, fontFace: "+mj-lt", objectName: "Questions" });
  text(s, "Nick, CJ and James", { x: M, y: 4.2, w: 4.9, h: 0.4, fontSize: 18, bold: true, color: PAPER, objectName: "Team" });
  text(s, [{ text: "drum.nicholassutin.com", options: { hyperlink: { url: URL } } }],
    { x: M, y: 4.7, w: 4.9, h: 0.4, fontSize: 18, bold: true, color: ORANGE, objectName: "Site link" });
  notes(s, [
    "Everyone. Leave this up during questions.",
    "The rubric says \"I'm not sure yet, and here is how I would find out\" is a strong answer to a tough question.",
  ]);
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
