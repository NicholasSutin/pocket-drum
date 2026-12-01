import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Color, MathUtils, Mesh, MeshStandardMaterial } from "three";

import type { FeatureHighlight } from "../../data/pocket-drum";

type ExplodedViewerProps = { modelUrl: string; activeFeature: FeatureHighlight };
type TrackedMaterial = { material: MeshStandardMaterial; active: boolean; originalColor: Color };
const accent = new Color("#ff4b12");
const wire = new Color("#78909a");
const black = new Color("#000000");

function matchesFeature(name: string, prefixes: readonly string[]) { return prefixes.some((prefix) => name.startsWith(prefix)); }

function Assembly({ modelUrl, activeFeature }: ExplodedViewerProps) {
  const { scene } = useGLTF(modelUrl);
  const model = useMemo(() => scene.clone(true), [scene]);
  const tracked = useMemo(() => {
    const materials: TrackedMaterial[] = [];
    model.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      child.material = Array.isArray(child.material) ? child.material.map((material) => material.clone()) : child.material.clone();
      const active = matchesFeature(child.name, activeFeature.meshPrefixes);
      (Array.isArray(child.material) ? child.material : [child.material]).forEach((material) => {
        if (material instanceof MeshStandardMaterial) materials.push({ material, active, originalColor: material.color.clone() });
      });
    });
    return materials;
  }, [model]);

  useEffect(() => {
    model.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      const isActive = matchesFeature(child.name, activeFeature.meshPrefixes);
      (Array.isArray(child.material) ? child.material : [child.material]).forEach((material) => {
        if (!(material instanceof MeshStandardMaterial)) return;
        material.wireframe = !isActive;
        material.transparent = true;
        material.depthWrite = isActive;
        material.needsUpdate = true;
      });
    });
    tracked.forEach((entry) => { entry.active = false; });
    model.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      const isActive = matchesFeature(child.name, activeFeature.meshPrefixes);
      (Array.isArray(child.material) ? child.material : [child.material]).forEach((material) => {
        if (!(material instanceof MeshStandardMaterial)) return;
        const entry = tracked.find((item) => item.material === material);
        if (entry) entry.active = isActive;
      });
    });
  }, [activeFeature, model, tracked]);

  useFrame((_, delta) => {
    tracked.forEach(({ material, active, originalColor }) => {
      material.opacity = MathUtils.damp(material.opacity, active ? 1 : 0.12, 7, delta);
      material.emissive.lerp(active ? accent : black, 1 - Math.exp(-delta * 7));
      material.emissiveIntensity = MathUtils.damp(material.emissiveIntensity, active ? 0.45 : 0, 7, delta);
      material.color.lerp(active ? originalColor : wire, 1 - Math.exp(-delta * 4));
    });
  });
  return <primitive object={model} />;
}

function Scene(props: ExplodedViewerProps) {
  return <Canvas camera={{ fov: 30, position: [0.23, 0.15, 0.31] }} dpr={[1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }}>
    <color attach="background" args={["#131415"]} />
    <ambientLight intensity={1.3} />
    <directionalLight intensity={2.8} position={[-0.32, 0.65, 0.45]} />
    <directionalLight intensity={0.9} position={[0.4, 0.18, -0.5]} />
    <Suspense fallback={null}><Assembly {...props} /></Suspense>
  </Canvas>;
}

export function ExplodedViewer(props: ExplodedViewerProps) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <div className="exploded-viewer">{hydrated ? <Scene {...props} /> : <div className="viewer-loading">Loading the assembly…</div>}</div>;
}
