# Pocket Drum Showcase

Cloudflare Workers + React Router scaffold for the Pocket Drum engineering showcase. It establishes the deployment shape, page boundaries, and 3D contract without filling in the finished portfolio site.

## Commands

```bash
npm run dev
npm run typecheck
npm run build
npm run deploy
```

## Routes

| URL | Purpose |
| --- | --- |
| `/` | Product-style showcase and interactive exploded viewer. |
| `/process` | Evidence-led process record. |

## 3D contract

`app/data/pocket-drum.ts` is the single source of truth for viewer layers. Each entry binds a human label to a GLB parent node (`PD_layer_*`) and its millimetre-scale vertical exploded offset.

`app/components/three/ExplodedViewer.tsx` mounts WebGL only after hydration; the page stays SSR-friendly while the 3D work runs in the visitor's browser. It uses R3F for the canvas and Drei for orbit controls and GLB loading.

The Graphite model at `public/models/b3-graphite.glb` came from the project source asset. When the model changes, retain the `PD_layer_*` parent names or update `app/data/pocket-drum.ts`.

## Agent handoff

- Keep portfolio claims precise: distinguish concept, design-verified work, and a physical prototype.
- Add visual callout lines in `ExplodedViewer.tsx`; do not duplicate layer definitions elsewhere.
- Use route modules in `app/routes/` and declare each URL in `app/routes.ts`.
- Add a Cloudflare binding in `wrangler.jsonc` only when a feature needs it. This showcase currently needs no runtime data service.
- See `../WEBSITE-SHOWCASE-PLAN.md` for structure, assets, visual direction, and rubric gaps.
