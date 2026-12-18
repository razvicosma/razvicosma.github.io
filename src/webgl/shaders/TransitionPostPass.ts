import * as THREE from 'three';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const TRANSITION_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Linear-space optical transition shader.
 * Must run in EffectComposer before OutputPass (no sRGB encoding or tone mapping here).
 */
const TRANSITION_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform float uEnergy;
  uniform float uTime;
  uniform float uAspect;

  varying vec2 vUv;

  void main() {
    vec2 dir = vUv - 0.5;
    float r2 = dot(dir, dir);

    // Subtle optical lens warp during chapter transitions
    vec2 warpedUv = clamp(vUv - dir * r2 * (uEnergy * 0.045), 0.001, 0.999);

    // Subtle anamorphic RGB chromatic aberration peaking at uEnergy
    vec2 caOffset = dir * (uEnergy * 0.0042 * (0.35 + r2 * 2.2));
    vec4 baseSample = texture2D(tDiffuse, warpedUv);
    float r = texture2D(tDiffuse, clamp(warpedUv + caOffset, 0.001, 0.999)).r;
    float b = texture2D(tDiffuse, clamp(warpedUv - caOffset, 0.001, 0.999)).b;
    vec3 col = vec3(r, baseSample.g, b);

    // Soft cool-indigo radial vignette during transitions
    float aspectDist = length(dir * vec2(uAspect, 1.0));
    col = mix(
      col,
      col * vec3(0.78, 0.76, 0.92),
      smoothstep(0.28, 0.92, aspectDist) * uEnergy * 0.36
    );

    // Subtle violet center sheen
    col += vec3(0.025, 0.016, 0.055) * uEnergy * (1.0 - smoothstep(0.0, 0.65, length(dir)));

    // Preserve linear RGBA for downstream OutputPass
    gl_FragColor = vec4(col, baseSample.a);
  }
`;

/**
 * Creates the scroll-velocity / chapter-transition post-processing pass.
 * Initialized disabled; FilmEngine pre-warms it at init and enables it dynamically
 * when uEnergy > 0.002.
 */
export function createTransitionPostPass(): ShaderPass {
  const material = new THREE.ShaderMaterial({
    name: 'TransitionPostPass',
    uniforms: {
      tDiffuse: { value: null },
      uEnergy: { value: 0 },
      uTime: { value: 0 },
      uAspect: { value: 1.0 },
    },
    vertexShader: TRANSITION_VERTEX_SHADER,
    fragmentShader: TRANSITION_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
  });

  const pass = new ShaderPass(material);
  pass.enabled = false;
  return pass;
}
