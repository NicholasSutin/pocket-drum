import { OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import { MathUtils } from "three";

import type { ExplodedLayer } from "../../data/pocket-drum";

type ExplodedViewerProps = {
  modelUrl: string;
  layers: readonly ExplodedLayer[];
};

function ExplodedModel({ modelUrl, layers, exploded }: ExplodedViewerProps & { exploded: boolean }) {
  const { scene } = useGLTF(modelUrl);
  const model = useMemo(() => scene.clone(true), [scene]);
  const layerNodes = useMemo(
    () => layers.flatMap((layer) => {
      const node = model.getObjectByName(layer.node);
      return node ? [{ node, restY: node.position.y, offsetMm: layer.offsetMm }] : [];
    }),
    [layers, model],
  );

  useFrame((_, delta) => {
    for (const layer of layerNodes) {
      const destination = layer.restY + (exploded ? layer.offsetMm * 0.001 : 0);
      layer.node.position.y = MathUtils.damp(layer.node.position.y, destination, 5, delta);
    }
  });

  return <primitive object={model} />;
}

function ViewerCanvas(props: ExplodedViewerProps & { exploded: boolean }) {
  return (
    <Canvas camera={{ fov: 30, position: [0.22, 0.16, 0.27] }} dpr={[1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }}>
      <color attach="background" args={["#161719"]} />
      <ambientLight intensity={1.4} />
      <directionalLight intensity={2.5} position={[-0.3, 0.7, 0.45]} />
      <directionalLight intensity={1.1} position={[0.45, 0.25, -0.6]} />
      <Suspense fallback={null}><ExplodedModel {...props} /></Suspense>
      <OrbitControls autoRotate={!props.exploded} autoRotateSpeed={0.8} enablePan={false} maxDistance={0.55} minDistance={0.16} />
    </Canvas>
  );
}

/** Canvas mounts only after hydration, keeping WebGL out of the Worker render. */
export function ExplodedViewer({ modelUrl, layers }: ExplodedViewerProps) {
  const [hydrated, setHydrated] = useState(false);
  const [exploded, setExploded] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <section className="exploded-viewer" aria-label="Interactive exploded view">
      <div className="canvas-wrap">
        {hydrated ? <ViewerCanvas modelUrl={modelUrl} layers={layers} exploded={exploded} /> : <div className="viewer-loading">Loading the 3D assembly…</div>}
      </div>
      <div className="viewer-sidebar">
        <button aria-pressed={exploded} className="button viewer-toggle" onClick={() => setExploded((value) => !value)} type="button">
          {exploded ? "Reassemble" : "Explode assembly"}
        </button>
        <p className="viewer-help">Drag to rotate · Scroll or pinch to zoom</p>
        <ul className="layer-list" aria-label="Assembly layers">
          {layers.map((layer) => <li key={layer.node}><strong>{layer.label}</strong><span>{layer.description}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
