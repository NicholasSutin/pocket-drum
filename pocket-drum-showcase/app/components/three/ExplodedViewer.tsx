import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type PointerEvent, type RefObject } from "react";
import {
  Box3, BufferGeometry, Color, DirectionalLight, EdgesGeometry, LineBasicMaterial, LineSegments, Matrix4, Mesh,
  MeshPhysicalMaterial, NeutralToneMapping, Object3D, PerspectiveCamera, ShaderMaterial, Sphere, Vector3,
  AdditiveBlending, type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

import { CALLOUTS, LAYER_OFFSET_MM, MODEL_URL, STOPS } from "../../data/pocket-drum";
import { createGhostMaterial, createRimMaterial } from "./ghostMaterial";

/*
 * Scroll-driven x-ray of the Pocket Drum.
 *
 * `progress` runs from 0 to STOPS.length - 1 (one unit per stop). At each stop
 * one callout's parts are drawn with their real materials and everything else
 * turns to glass (ghostMaterial.ts) with faint feature lines. The camera swings
 * round to face that part, and the layers spread apart by the stop's amount.
 * Numbered circles like the paper sketch's point at the part.
 *
 * Dragging turns the camera round the current view (yaw about the vertical,
 * pitch up and down). Let go and a spring brings it back to the scroll pose.
 */

const REST = CALLOUTS.length;                 // group index for parts with no callout
const LAST = STOPS.length - 1;
const NO_EDGES = /_(print|silk)_|_mark$|diode_tab|_lead_|_end_-?1$|key_icon|_label$|screen_ui|_dial_/;
const NO_GHOST = /_(print|silk)_|_mark$|key_icon|_label$|screen_ui/;
const EDGE = new Color("#b8cfe6");
const ACCENT = new Color("#ff5a1f");
const MIN_RADIUS = 0.04;                       // metres: close-ups still show the parts around
const EDGE_FOCUS = 0.22;                       // orange lines over the focused part
const EDGE_BASE = 0.075;                       // feature lines on glass parts
const STOP_OF = CALLOUTS.map((_, i) => STOPS.findIndex((s) => s.callout === i));
const DRAG_TURN = Math.PI;                     // radians per screen height of drag
const MAX_ELEVATION = 1.45;                    // radians: never quite straight down or up, so the view can't flip
const SPRING = 70;                             // snap-back stiffness
const SPRING_DAMPING = 2 * Math.sqrt(SPRING) * 0.72;  // a touch under critical: one small overshoot

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** How much stop k is "on" at scroll position s: 1 when parked on it, 0 a stop away. */
const weight = (s: number, k: number) => 1 - smooth(0.2, 0.62, Math.abs(s - k));
/** Hold still near each stop, move in between. */
const between = (f: number) => { const t = clamp01((f - 0.15) / 0.7); return t * t * t * (t * (t * 6 - 15) + 10); };

type SolidMaterial = Material & { opacity: number; depthWrite: boolean };
type Group = {
  solids: Mesh[];
  mats: { m: SolidMaterial; base: number }[];
  ghost: ShaderMaterial;
  ghosts: Mesh[];
  rim: ShaderMaterial;
  rims: Mesh[];
  edge: LineBasicMaterial;
  lines: LineSegments[];
};
/** The drag on top of the scroll pose, in radians. Shared by the pointer handlers and the frame loop. */
export type Orbit = { yaw: number; pitch: number; vYaw: number; vPitch: number; dragging: boolean; pointer: number; x: number; y: number };
type StopFrame = { center: Vector3; radius: number; dir: Vector3; explode: number; zoom: number; shift: number; corners: Vector3[] };
type Rig = ReturnType<typeof buildRig>;

function solidCopy(src: Material) {
  const m = src.clone() as SolidMaterial;
  if (m instanceof MeshPhysicalMaterial && m.transmission > 0) {
    m.transmission = 0;                        // the screen lens: plain tint, no extra render pass
    m.opacity = 0.4;
  }
  m.transparent = true;                        // so each part can fade between solid and glass
  m.forceSinglePass = true;                    // double-sided + transparent would otherwise draw twice
  m.polygonOffset = true;                      // keep the orange feature lines on top of the surface
  m.polygonOffsetFactor = 1;
  m.polygonOffsetUnits = 1;
  return m;
}

function fillCopy(src: BufferGeometry, m: Matrix4) {
  const g = new BufferGeometry();
  g.setAttribute("position", src.getAttribute("position").clone());
  if (src.getAttribute("normal")) g.setAttribute("normal", src.getAttribute("normal").clone());
  if (src.index) g.setIndex(src.index.clone());
  g.applyMatrix4(m);
  const flat = g.index ? g.toNonIndexed() : g;
  if (!flat.getAttribute("normal")) flat.computeVertexNormals();
  return flat;
}

function buildRig(source: Object3D) {
  const root = source.clone(true);
  root.updateMatrixWorld(true);
  const layers: { node: Object3D; rest: Vector3; offset: number }[] = [];
  root.traverse((node) => {
    const m = node.name.match(/^PD_layer_(\w+)$/);
    if (m && m[1] in LAYER_OFFSET_MM) layers.push({ node, rest: node.position.clone(), offset: LAYER_OFFSET_MM[m[1]] * 0.001 });
  });

  const groups: Group[] = Array.from({ length: REST + 1 }, () => ({
    solids: [], mats: [], ghosts: [], rims: [], lines: [], ghost: createGhostMaterial(), rim: createRimMaterial(),
    edge: new LineBasicMaterial({ color: EDGE, transparent: true, opacity: EDGE_BASE, depthWrite: false, blending: AdditiveBlending }),
  }));
  const groupOf = (name: string) => { const i = CALLOUTS.findIndex((c) => c.match.test(name)); return i < 0 ? REST : i; };
  const cache = new Map<string, SolidMaterial>();
  const anchors = new Map<string, { node: Object3D; local: Vector3 }>();
  const buckets = new Map<string, { layer: Object3D; g: number; fill: BufferGeometry[]; lines: BufferGeometry[] }>();
  const inv = new Matrix4();
  const rel = new Matrix4();

  for (const layer of layers) {
    inv.copy(layer.node.matrixWorld).invert();
    for (const part of [...layer.node.children]) {
      const g = groupOf(part.name);
      const center = new Box3().setFromObject(part).getCenter(new Vector3());
      anchors.set(part.name, { node: part, local: part.worldToLocal(center) });
      part.traverse((obj) => {
        if (!(obj instanceof Mesh)) return;
        const list: Material[] = Array.isArray(obj.material) ? obj.material : [obj.material];
        const copies = list.map((mat) => {
          const key = `${g}:${mat.uuid}`;
          let c = cache.get(key);
          if (!c) {
            c = solidCopy(mat);
            cache.set(key, c);
            groups[g].mats.push({ m: c, base: c.opacity });
          }
          return c;
        });
        obj.material = Array.isArray(obj.material) ? copies : copies[0];
        groups[g].solids.push(obj);

        const key = `${g}|${layer.node.name}`;
        let b = buckets.get(key);
        if (!b) buckets.set(key, (b = { layer: layer.node, g, fill: [], lines: [] }));
        rel.multiplyMatrices(inv, obj.matrixWorld);
        if (!NO_GHOST.test(part.name)) b.fill.push(fillCopy(obj.geometry, rel));
        if (!NO_EDGES.test(part.name)) b.lines.push(new EdgesGeometry(obj.geometry, 32).applyMatrix4(rel));
      });
    }
  }

  // One glass mesh and one line set per callout per layer, so the whole x-ray
  // costs a few dozen draw calls on top of the parts themselves.
  for (const b of buckets.values()) {
    const grp = groups[b.g];
    if (b.fill.length) {
      const merged = mergeGeometries(b.fill);
      const mesh = new Mesh(merged, grp.ghost);
      mesh.renderOrder = 1;
      b.layer.add(mesh);
      grp.ghosts.push(mesh);
      if (b.g < REST) {                          // only parts with a callout can be in focus
        const rim = new Mesh(merged, grp.rim);
        rim.renderOrder = 3;
        b.layer.add(rim);
        grp.rims.push(rim);
      }
    }
    if (b.lines.length) {
      const lines = new LineSegments(mergeGeometries(b.lines), grp.edge);
      lines.renderOrder = 2;
      b.layer.add(lines);
      grp.lines.push(lines);
    }
    [...b.fill, ...b.lines].forEach((geo) => geo.dispose());
  }

  const setExplode = (e: number) => {
    for (const l of layers) l.node.position.set(l.rest.x, l.rest.y + l.offset * e, l.rest.z);
    root.updateMatrixWorld(true);
  };

  // Where the camera looks, and how big the subject is, at each stop.
  const stops: StopFrame[] = STOPS.map((stop) => {
    setExplode(stop.explode);
    const box = new Box3();
    const parts = stop.callout === null ? groups.flatMap((g) => g.solids) : groups[stop.callout].solids;
    parts.forEach((m) => box.expandByObject(m));
    const whole = new Box3();
    groups.forEach((g) => g.solids.forEach((m) => whole.expandByObject(m)));
    const sphere = box.getBoundingSphere(new Sphere());
    if (stop.callout !== null) sphere.radius = Math.max(sphere.radius, MIN_RADIUS);
    const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new Vector3(
      i & 1 ? whole.max.x : whole.min.x, i & 2 ? whole.max.y : whole.min.y, i & 4 ? whole.max.z : whole.min.z));
    return {
      center: sphere.center.clone(), radius: sphere.radius, dir: new Vector3(...stop.dir).normalize(),
      explode: stop.explode, zoom: stop.zoom ?? 1, shift: stop.shift ?? 0.14, corners,
    };
  });
  setExplode(0);

  const anchorOf = CALLOUTS.map((c) => anchors.get(c.anchor) ?? null);
  return { root, groups, stops, setExplode, anchorOf };
}

/** Slerp between two unit vectors. */
function slerpDir(a: Vector3, b: Vector3, t: number, out: Vector3) {
  const d = Math.min(1, Math.max(-1, a.dot(b)));
  const th = Math.acos(d);
  if (th < 1e-3) return out.copy(a).lerp(b, t).normalize();
  const s = Math.sin(th);
  return out.copy(a).multiplyScalar(Math.sin((1 - t) * th) / s).addScaledVector(b, Math.sin(t * th) / s).normalize();
}

export type CalloutDom = { g: SVGGElement | null; line: SVGLineElement | null; dot: SVGCircleElement | null; badge: SVGCircleElement | null; label: SVGTextElement | null };

type AssemblyProps = {
  progress: RefObject<number>;
  orbit: RefObject<Orbit>;
  callouts: RefObject<CalloutDom[]>;
  onStop: (stop: number) => void;
  reducedMotion: boolean;
};

function Assembly({ progress, orbit, callouts, onStop, reducedMotion }: AssemblyProps) {
  const { scene } = useGLTF(MODEL_URL);
  const rig: Rig = useMemo(() => buildRig(scene), [scene]);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const key = useMemo(() => new DirectionalLight("#ffffff", 2.4), []);
  const state = useRef({ s: progress.current ?? 0, stop: -1 });
  const tmp = useMemo(() => ({
    dir: new Vector3(), target: new Vector3(), pos: new Vector3(), v: new Vector3(), up: new Vector3(0, 1, 0),
    right: new Vector3(), box: new Box3(), screen: [] as { x: number; y: number; ok: boolean }[], corners: [] as Vector3[],
  }), []);

  useEffect(() => () => {
    rig.groups.forEach((g) => {
      g.ghost.dispose(); g.rim.dispose(); g.edge.dispose(); g.mats.forEach(({ m }) => m.dispose());
      [...g.ghosts, ...g.lines].forEach((o) => o.geometry.dispose());
    });
  }, [rig]);

  useFrame((three, delta) => {
    const st = state.current;
    const goal = progress.current ?? 0;
    st.s += (goal - st.s) * (1 - Math.exp(-(reducedMotion ? 14 : 5) * Math.min(delta, 0.1)));
    if (Math.abs(goal - st.s) < 1e-4) st.s = goal;
    const s = st.s;
    const near = Math.round(s);
    if (near !== st.stop) { st.stop = near; onStop(near); }

    // Pose: hold at a stop, glide to the next.
    const i = Math.min(LAST - 1, Math.max(0, Math.floor(s)));
    const e = between(s - i);
    const A = rig.stops[i];
    const B = rig.stops[i + 1];
    const explode = A.explode + (B.explode - A.explode) * e;
    rig.setExplode(explode);

    const t = three.clock.elapsedTime;
    slerpDir(A.dir, B.dir, e, tmp.dir);
    if (!reducedMotion) tmp.dir.applyAxisAngle(tmp.up, Math.sin(t * 0.28) * 0.035).normalize();

    // The drag: follow the pointer while held, spring back once let go.
    const o = orbit.current;
    if (o) {
      const dt = Math.min(delta, 0.05);
      if (!o.dragging) {
        if (reducedMotion) {
          const f = Math.exp(-12 * dt);
          o.yaw *= f; o.pitch *= f;
        } else {
          o.vYaw += (-SPRING * o.yaw - SPRING_DAMPING * o.vYaw) * dt; o.yaw += o.vYaw * dt;
          o.vPitch += (-SPRING * o.pitch - SPRING_DAMPING * o.vPitch) * dt; o.pitch += o.vPitch * dt;
        }
        if (Math.abs(o.yaw) + Math.abs(o.pitch) + Math.abs(o.vYaw) + Math.abs(o.vPitch) < 1e-4) o.yaw = o.pitch = o.vYaw = o.vPitch = 0;
      }
      if (o.yaw || o.pitch) {
        const el0 = Math.asin(Math.min(1, Math.max(-1, tmp.dir.y)));
        o.pitch = Math.min(MAX_ELEVATION - el0, Math.max(-MAX_ELEVATION - el0, o.pitch));
        const az = Math.atan2(tmp.dir.x, tmp.dir.z) + o.yaw;
        const el = el0 + o.pitch;
        tmp.dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
      }
    }
    tmp.target.copy(A.center).lerp(B.center, e);
    const radius = (A.radius * A.zoom) + (B.radius * B.zoom - A.radius * A.zoom) * e;
    const shift = A.shift + (B.shift - A.shift) * e;
    const { width: w, height: h } = three.size;
    const vfov = (camera.fov * Math.PI) / 180;
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * (w / h));
    const dist = radius / Math.sin(Math.min(vfov, hfov) / 2);
    camera.position.copy(tmp.target).addScaledVector(tmp.dir, dist);
    camera.near = dist * 0.05;
    camera.far = dist * 6;
    camera.lookAt(tmp.target);
    camera.setViewOffset(w, h, -shift * w, 0, w, h);
    camera.updateMatrixWorld();

    // Key light rides with the camera: up and to the left of it.
    tmp.right.crossVectors(tmp.dir, tmp.up).normalize();
    key.position.copy(tmp.target).addScaledVector(tmp.dir, dist).addScaledVector(tmp.right, dist * 0.7).addScaledVector(tmp.up, dist * 0.9);
    key.target.position.copy(tmp.target);
    key.target.updateMatrixWorld();
    tmp.v.copy(key.position).sub(tmp.target).normalize();

    // Solid or glass.
    const all = Math.max(weight(s, 0), weight(s, LAST));
    rig.groups.forEach((g, gi) => {
      const focus = gi < REST ? weight(s, STOP_OF[gi]) : 0;
      const w8 = Math.max(focus, all);
      for (const { m, base } of g.mats) { m.opacity = base * w8; m.depthWrite = w8 > 0.55; }
      for (const mesh of g.solids) mesh.visible = w8 > 0.003;
      const glass = 1 - w8;
      g.ghost.uniforms.uFade.value = glass;
      g.ghost.uniforms.uTime.value = t;
      (g.ghost.uniforms.uLightDir.value as Vector3).copy(tmp.v);
      for (const m of g.ghosts) m.visible = glass > 0.003;
      const k = focus * (1 - all);
      g.rim.uniforms.uFade.value = k * 0.55;
      for (const m of g.rims) m.visible = k > 0.003;
      g.edge.opacity = EDGE_BASE * glass + EDGE_FOCUS * k;
      g.edge.color.copy(EDGE).lerp(ACCENT, k);
      for (const l of g.lines) l.visible = g.edge.opacity > 0.003;
    });

    // Sketch-style callouts.
    const doms = callouts.current;
    if (!doms) return;
    const overview = weight(s, 0);
    tmp.corners.length = 0;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let c = 0; c < 8; c++) {
      tmp.v.copy(A.corners[c]).lerp(B.corners[c], e).project(camera);
      const x = (tmp.v.x * 0.5 + 0.5) * w, y = (0.5 - tmp.v.y * 0.5) * h;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const exit = (ax: number, ay: number, dx: number, dy: number, r: { x0: number; x1: number; y0: number; y1: number }) => {
      const tx = dx > 0 ? (r.x1 - ax) / dx : dx < 0 ? (r.x0 - ax) / dx : Infinity;
      const ty = dy > 0 ? (r.y1 - ay) / dy : dy < 0 ? (r.y0 - ay) / dy : Infinity;
      return Math.max(0, Math.min(tx, ty));
    };
    const placed: { x: number; y: number; a: number }[] = [];
    rig.anchorOf.forEach((anchor, ci) => {
      const focus = weight(s, STOP_OF[ci]) * (1 - all);
      const a = Math.max(overview, focus);
      if (!anchor || a < 0.01) { placed.push({ x: 0, y: 0, a: 0 }); return; }
      tmp.v.copy(anchor.local);
      anchor.node.localToWorld(tmp.v).project(camera);
      const ax = (tmp.v.x * 0.5 + 0.5) * w, ay = (0.5 - tmp.v.y * 0.5) * h;
      tmp.screen[ci] = { x: ax, y: ay, ok: tmp.v.z < 1 };
      let dx = ax - cx, dy = ay - cy;
      const len = Math.hypot(dx, dy);
      if (len < 1) { dx = -0.7; dy = -0.7; } else { dx /= len; dy /= len; }
      // Overview: just outside the model's outline, like the sketch.
      // Close-up: just outside the focused part, pointing away from the model's middle.
      const whole = exit(ax, ay, dx, dy, { x0: minX, x1: maxX, y0: minY, y1: maxY }) + 34;
      let near = 90;
      if (overview < 0.99) {
        tmp.box.makeEmpty();
        for (const m of rig.groups[ci].solids) tmp.box.expandByObject(m);
        let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        for (let c = 0; c < 8; c++) {
          tmp.v.set(c & 1 ? tmp.box.max.x : tmp.box.min.x, c & 2 ? tmp.box.max.y : tmp.box.min.y, c & 4 ? tmp.box.max.z : tmp.box.min.z).project(camera);
          const x = (tmp.v.x * 0.5 + 0.5) * w, y = (0.5 - tmp.v.y * 0.5) * h;
          x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        }
        near = Math.min(exit(ax, ay, dx, dy, { x0, x1, y0, y1 }), Math.min(w, h) * 0.3) + 48;
      }
      const reach = whole * overview + near * (1 - overview);
      placed.push({ x: ax + dx * reach, y: ay + dy * reach, a });
    });
    for (let pass = 0; pass < 6; pass++) {    // nudge overlapping circles apart
      for (let p = 0; p < placed.length; p++) for (let q = p + 1; q < placed.length; q++) {
        const P = placed[p], Q = placed[q];
        if (P.a < 0.01 || Q.a < 0.01) continue;
        const ddx = Q.x - P.x, ddy = Q.y - P.y, d = Math.hypot(ddx, ddy) || 1;
        if (d < 40) { const push = (40 - d) / 2; P.x -= (ddx / d) * push; P.y -= (ddy / d) * push; Q.x += (ddx / d) * push; Q.y += (ddy / d) * push; }
      }
    }
    placed.forEach((P, ci) => {
      const dom = doms[ci];
      if (!dom?.g) return;
      const A2 = tmp.screen[ci];
      const show = P.a >= 0.01 && A2?.ok;
      dom.g.style.opacity = show ? String(P.a) : "0";
      if (!show) return;
      const bx = Math.min(w - 28, Math.max(28, P.x)), by = Math.min(h - 28, Math.max(28, P.y));
      const ux = A2.x - bx, uy = A2.y - by, ul = Math.hypot(ux, uy) || 1;
      dom.line?.setAttribute("x1", String(bx + (ux / ul) * 15));
      dom.line?.setAttribute("y1", String(by + (uy / ul) * 15));
      dom.line?.setAttribute("x2", String(A2.x));
      dom.line?.setAttribute("y2", String(A2.y));
      dom.dot?.setAttribute("cx", String(A2.x));
      dom.dot?.setAttribute("cy", String(A2.y));
      dom.badge?.setAttribute("cx", String(bx));
      dom.badge?.setAttribute("cy", String(by));
      dom.label?.setAttribute("x", String(bx));
      dom.label?.setAttribute("y", String(by + 0.5));
    });
  });

  return <>
    <primitive object={rig.root} />
    <primitive object={key} />
    <primitive object={key.target} />
  </>;
}

function Studio() {
  return <Environment resolution={256} frames={1} environmentIntensity={0.85}>
    <Lightformer form="rect" intensity={2.4} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[8, 6, 1]} />
    <Lightformer form="rect" intensity={3.2} position={[-5, 1.5, 1]} rotation-y={Math.PI / 2} scale={[1.2, 7, 1]} />
    <Lightformer form="rect" intensity={1.6} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[1.2, 7, 1]} />
    <Lightformer form="rect" color="#ff7a3d" intensity={1.1} position={[0, 0.5, -6]} scale={[7, 1.2, 1]} />
    <Lightformer form="rect" intensity={1.4} position={[0, 1, 6]} rotation-y={Math.PI} scale={[7, 2, 1]} />
    <Lightformer form="rect" intensity={0.9} position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[6, 6, 1]} />
  </Environment>;
}

type ViewerProps = { progress: RefObject<number>; onStop: (stop: number) => void };

export function ExplodedViewer({ progress, onStop }: ViewerProps) {
  const host = useRef<HTMLDivElement>(null);
  const orbit = useRef<Orbit>({ yaw: 0, pitch: 0, vYaw: 0, vPitch: 0, dragging: false, pointer: -1, x: 0, y: 0 });
  const callouts = useRef<CalloutDom[]>(CALLOUTS.map(() => ({ g: null, line: null, dot: null, badge: null, label: null })));
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "200px" });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, []);

  // Drag to turn the camera; it springs back on release (see Assembly).
  const grab = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || orbit.current.dragging) return;
    Object.assign(orbit.current, { dragging: true, pointer: e.pointerId, x: e.clientX, y: e.clientY, vYaw: 0, vPitch: 0 });
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("dragging");
  };
  const turn = (e: PointerEvent<HTMLDivElement>) => {
    const o = orbit.current;
    if (!o.dragging || e.pointerId !== o.pointer) return;
    const k = DRAG_TURN / window.innerHeight;
    o.yaw = Math.min(Math.PI, Math.max(-Math.PI, o.yaw - (e.clientX - o.x) * k));
    o.pitch += (e.clientY - o.y) * k;
    o.x = e.clientX; o.y = e.clientY;
  };
  const release = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== orbit.current.pointer) return;
    Object.assign(orbit.current, { dragging: false, pointer: -1 });
    e.currentTarget.classList.remove("dragging");
  };

  return <div className="xray-viewer" ref={host} onPointerDown={grab} onPointerMove={turn} onPointerUp={release} onPointerCancel={release}>
    <Canvas
      frameloop={inView ? "always" : "never"}
      camera={{ fov: 24, position: [0.2, 0.25, 0.3], near: 0.01, far: 10 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1.05; }}
    >
      <color attach="background" args={["#0c0d0f"]} />
      <Studio />
      <Suspense fallback={null}>
        <Assembly progress={progress} orbit={orbit} callouts={callouts} onStop={onStop} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
    <svg className="xray-callouts" aria-hidden="true">
      {CALLOUTS.map((c, i) => <g key={c.n} style={{ opacity: 0 }} ref={(el) => { callouts.current[i].g = el; }}>
        <line ref={(el) => { callouts.current[i].line = el; }} />
        <circle className="dot" r="2.5" ref={(el) => { callouts.current[i].dot = el; }} />
        <circle className="badge" r="14" ref={(el) => { callouts.current[i].badge = el; }} />
        <text ref={(el) => { callouts.current[i].label = el; }}>{c.n}</text>
      </g>)}
    </svg>
  </div>;
}

useGLTF.preload(MODEL_URL);
