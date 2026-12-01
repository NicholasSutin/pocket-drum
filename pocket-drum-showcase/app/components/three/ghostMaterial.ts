import { AdditiveBlending, Color, DoubleSide, NormalBlending, ShaderMaterial, Vector3 } from "three";

/**
 * "Liquid glass" for the parts that are not in focus.
 *
 * - Fresnel: faces seen edge-on glow, faces seen straight on almost vanish, so
 *   each part reads as a glass shell you can see through.
 * - A thin-film colour shift on the rim (like a soap bubble) and a slow noise
 *   flowing through the glass give it the soft, gooey quality.
 * - A specular sheen from the key light keeps it looking like a hard surface.
 *
 * Alpha-blended with depth writes off: every hidden layer shows through, and
 * stacked layers tend toward the tint instead of burning out to white. The
 * focused part (drawn first, writing depth) hides the glass behind it.
 */
const vertexShader = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying vec3 vPosW;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosW = world.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewW = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uFade;
  uniform float uTime;
  uniform float uBody;
  uniform float uRim;
  uniform vec3 uTint;
  uniform vec3 uRimColor;
  uniform vec3 uLightDir;
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying vec3 vPosW;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(vViewW);
    float facing = abs(dot(n, v));
    float fres = pow(1.0 - facing, 2.6);

    // Slow liquid flow through the glass (world units are metres).
    vec3 q = vPosW * 70.0 + vec3(0.0, uTime * 0.12, uTime * 0.05);
    float flow = noise(q) * 0.6 + noise(q * 2.3 + 4.0) * 0.4;

    // Thin-film tint: the hue drifts with viewing angle and position.
    float film = fres * 1.6 + flow * 0.5 + dot(vPosW, vec3(6.0, 9.0, 4.0));
    vec3 irid = 0.55 + 0.45 * cos(6.2831 * (film + vec3(0.0, 0.33, 0.67)));

    // Sheen from the key light.
    vec3 h = normalize(normalize(uLightDir) + v);
    float spec = pow(max(abs(dot(n, h)), 0.0), 80.0);

    vec3 rim = mix(uRimColor, uRimColor * irid * 1.2, 0.34);
    float body = uBody * (0.45 + 1.1 * flow);
    float edge = fres * uRim * (0.7 + 0.6 * flow);
    vec3 col = (uTint * body + rim * edge) / max(body + edge, 1e-4);
    float alpha = clamp(body + edge + spec * 0.35, 0.0, 1.0);
    col = mix(col, vec3(1.0), clamp(spec * 0.35 / max(alpha, 1e-4), 0.0, 1.0));
    gl_FragColor = vec4(col, alpha * uFade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createGhostMaterial() {
  return new ShaderMaterial({
    uniforms: {
      uFade: { value: 1 },
      uTime: { value: 0 },
      uBody: { value: 0.03 },
      uRim: { value: 0.36 },
      uTint: { value: new Color("#5d7389") },
      uRimColor: { value: new Color("#d4e4f2") },
      uLightDir: { value: new Vector3(-0.4, 0.8, 0.45) },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
    side: DoubleSide,
    toneMapped: true,
  });
}

/**
 * A thin warm rim drawn over the part in focus, so dark parts (the speaker,
 * connectors, the battery's underside) still separate from the dark stage.
 */
const rimFragment = /* glsl */ `
  uniform float uFade;
  uniform vec3 uColor;
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying vec3 vPosW;
  void main() {
    float facing = abs(dot(normalize(vNormalW), normalize(vViewW)));
    float rim = pow(1.0 - facing, 3.0);
    gl_FragColor = vec4(uColor * rim, rim * uFade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createRimMaterial() {
  return new ShaderMaterial({
    uniforms: { uFade: { value: 0 }, uColor: { value: new Color("#ffb08a") } },
    vertexShader,
    fragmentShader: rimFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: true,
  });
}
