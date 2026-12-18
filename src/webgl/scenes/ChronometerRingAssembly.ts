import * as THREE from 'three';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';
import { createMorphDissolveUniforms, patchMaterialsWithDissolve } from '../shaders/morphDissolve';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Smoothly steps across 4 discrete indices (0 -> 1 -> 2 -> 3) with brief
 * dwell plateaus so each milestone settles clearly at the front index.
 */
function steppedMilestoneCurve(t: number): number {
  const clamped = clamp01(t);
  const scaled = clamped * 3;
  const idx = Math.min(2, Math.floor(scaled));
  const local = scaled - idx;
  // Blend linear progress with cubic smoothstep inside each quarter-turn
  const eased = local * local * (3 - 2 * local);
  return idx + lerp(local, eased, 0.72);
}

export function createChronometerRingAssembly(textures: StudioTextures): SceneAssembly {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const solidMaterials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };
  const trackSolidMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    solidMaterials.push(mat);
    return mat;
  };

  const root = new THREE.Group();
  root.name = 'ChronometerRingAssembly';
  root.visible = false;

  // Pivot for overall horizontal tilt-back transition (0.588 -> 0.648) and pointer parallax
  const gyroPivot = new THREE.Group();
  root.add(gyroPivot);

  // Stationary outer fiducial index bracket at 12-o'clock (+Y)
  const indexBracketGroup = new THREE.Group();
  gyroPivot.add(indexBracketGroup);

  // Rotating chronometer wheel (outer titanium ring, smoked-glass bezel, 60 ticks, 4 jewels)
  const wheelGroup = new THREE.Group();
  gyroPivot.add(wheelGroup);

  // Inner counter-rotating & tilting gimbal assembly
  const gimbalGroup = new THREE.Group();
  gyroPivot.add(gimbalGroup);

  const innerGimbalGroup = new THREE.Group();
  gimbalGroup.add(innerGimbalGroup);

  const vernierGroup = new THREE.Group();
  gimbalGroup.add(vernierGroup);

  // ---------------------------------------------------------------------------
  // 1. Outer Machined Ring Body (LatheGeometry, radius ~2.1)
  // ---------------------------------------------------------------------------
  // Closed cross-section profile revolved around Y, then rotated +90deg X into XY plane.
  const outerProfile: THREE.Vector2[] = [
    new THREE.Vector2(1.66, -0.14),
    new THREE.Vector2(1.74, -0.14),
    new THREE.Vector2(1.78, -0.10),
    new THREE.Vector2(1.98, -0.10),
    new THREE.Vector2(2.02, -0.18),
    new THREE.Vector2(2.11, -0.18),
    new THREE.Vector2(2.15, -0.13),
    new THREE.Vector2(2.15, -0.03),
    new THREE.Vector2(2.12, -0.015),
    new THREE.Vector2(2.12, 0.015),
    new THREE.Vector2(2.15, 0.03),
    new THREE.Vector2(2.15, 0.13),
    new THREE.Vector2(2.11, 0.18),
    new THREE.Vector2(2.02, 0.18),
    new THREE.Vector2(1.98, 0.09), // Recessed calibration channel floor
    new THREE.Vector2(1.78, 0.09),
    new THREE.Vector2(1.74, 0.15), // Inner raised flange lip
    new THREE.Vector2(1.66, 0.15),
    new THREE.Vector2(1.66, -0.14),
  ];

  const outerRingGeo = trackGeo(new THREE.LatheGeometry(outerProfile, 56));
  const titaniumMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0x202034,
      metalness: 0.92,
      roughness: 0.32,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.12, 0.12),
            roughnessMap: textures.brushedRoughness,
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );

  const outerRingMesh = new THREE.Mesh(outerRingGeo, titaniumMat);
  outerRingMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(outerRingMesh);

  // Subtle chamfered iris trim ring tucked along the inner flange edge
  const trimRingGeo = trackGeo(new THREE.TorusGeometry(1.72, 0.012, 10, 56));
  const trimMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0x6e56cf,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.45,
      metalness: 0.8,
            roughness: 0.22,
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );
  const trimRingMesh = new THREE.Mesh(trimRingGeo, trimMat);
  trimRingMesh.position.z = 0.155;
  wheelGroup.add(trimRingMesh);

  // ---------------------------------------------------------------------------
  // 2. Smoked-Glass Optical Bezel Ring (concentric LatheGeometry)
  // ---------------------------------------------------------------------------
  const glassProfile: THREE.Vector2[] = [
    new THREE.Vector2(1.36, -0.075),
    new THREE.Vector2(1.64, -0.075),
    new THREE.Vector2(1.67, -0.045),
    new THREE.Vector2(1.67, 0.045),
    new THREE.Vector2(1.64, 0.085),
    new THREE.Vector2(1.40, 0.085),
    new THREE.Vector2(1.35, 0.05),
    new THREE.Vector2(1.35, -0.05),
    new THREE.Vector2(1.36, -0.075),
  ];

  const glassGeo = trackGeo(new THREE.LatheGeometry(glassProfile, 56));
  // Permanently translucent smoked-amethyst optical bezel (no transmission pass)
  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x2a2054,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.14,
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      ior: 1.5,
      reflectivity: 0.9,
      envMapIntensity: 1.45,
      transparent: true,
      depthWrite: false,
      opacity: 0.56,
    })
  );

  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(glassMesh);

  // ---------------------------------------------------------------------------
  // 3. 56 Instanced Milled Calibration Ticks (skip 4 cardinals at jewel sockets)
  // ---------------------------------------------------------------------------
  const TICK_COUNT = 60;
  const NON_CARDINAL_TICK_COUNT = TICK_COUNT - 4;
  const tickGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
  const tickMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.86,
            roughness: 0.24,
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );

  const tickInstances = new THREE.InstancedMesh(tickGeo, tickMat, NON_CARDINAL_TICK_COUNT);
  const dummy = new THREE.Object3D();
  const majorColor = new THREE.Color('#ECEAF4');
  const minorColor = new THREE.Color('#34324D');
  const tickRadius = 1.88;

  let instanceIndex = 0;
  for (let i = 0; i < TICK_COUNT; i++) {
    if (i % 15 === 0) continue;

    // Angle 0 at 12-o'clock (+Y), advancing clockwise
    const angle = (i / TICK_COUNT) * Math.PI * 2;
    const isMajor = i % 5 === 0;

    const length = isMajor ? 0.135 : 0.075;
    const width = isMajor ? 0.022 : 0.011;
    const depth = isMajor ? 0.036 : 0.022;

    const sinA = Math.sin(angle);
    const cosA = Math.cos(angle);

    dummy.position.set(sinA * tickRadius, cosA * tickRadius, 0.112);
    dummy.rotation.set(0, 0, -angle);
    dummy.scale.set(width, length, depth);
    dummy.updateMatrix();

    tickInstances.setMatrixAt(instanceIndex, dummy.matrix);
    tickInstances.setColorAt(instanceIndex, isMajor ? majorColor : minorColor);
    instanceIndex++;
  }
  tickInstances.instanceMatrix.needsUpdate = true;
  if (tickInstances.instanceColor) {
    tickInstances.instanceColor.needsUpdate = true;
  }
  // Static relative to wheelGroup; wheelGroup handles rotation
  tickInstances.matrixAutoUpdate = false;
  tickInstances.updateMatrix();
  wheelGroup.add(tickInstances);

  // ---------------------------------------------------------------------------
  // 4. 4 Luminous Milestone Index Jewels (TUM -> NTT DATA -> Bosch -> TUCN/U.Porto)
  // ---------------------------------------------------------------------------
  const jewelGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.025, 0.05, 8));
  const bezelSocketGeo = trackGeo(new THREE.CylinderGeometry(0.092, 0.112, 0.055, 12));
  const jewelMats: THREE.MeshStandardMaterial[] = [];
  const jewelMeshes: THREE.Mesh[] = [];
  const jewelRadius = 2.045;

  for (let i = 0; i < 4; i++) {
    // Placed at 0° (12 o'clock), -90° (3 o'clock), -180° (6 o'clock), -270° (9 o'clock)
    // so positive wheelGroup.rotation.z steps bring each milestone cleanly to 12 o'clock.
    const angle = i * Math.PI * 0.5;
    const x = Math.sin(angle) * jewelRadius;
    const y = Math.cos(angle) * jewelRadius;

    const socket = new THREE.Mesh(bezelSocketGeo, titaniumMat);
    socket.position.set(x, y, 0.175);
    socket.rotation.x = Math.PI * 0.5;
    socket.rotation.y = angle;
    wheelGroup.add(socket);

    const jewelMat = trackSolidMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#9B87F5'),
        emissive: new THREE.Color('#9B87F5'),
        emissiveIntensity: 0.35,
        metalness: 0.24,
        roughness: 0.14,
                flatShading: true,
        transparent: true,
        depthWrite: true,
        opacity: 1,
      })
    );
    jewelMats.push(jewelMat);

    const jewel = new THREE.Mesh(jewelGeo, jewelMat);
    jewel.position.set(x, y, 0.205);
    jewel.rotation.order = 'ZXY';
    jewel.rotation.set(-Math.PI * 0.5, 0, -angle);
    jewel.scale.set(0.92, 1.0, 1.28);
    wheelGroup.add(jewel);
    jewelMeshes.push(jewel);
  }

  // Stationary 12-o'clock sleek faceted architectural fiducial needle
  const pointerGeo = trackGeo(new THREE.ConeGeometry(0.032, 0.21, 4));
  const pointerMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0xeceaf4,
      emissive: new THREE.Color('#C4B5FD'),
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.18,
            flatShading: true,
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );
  const pointerMesh = new THREE.Mesh(pointerGeo, pointerMat);
  pointerMesh.position.set(0, 2.27, 0.19);
  pointerMesh.rotation.set(0, Math.PI * 0.25, Math.PI);
  indexBracketGroup.add(pointerMesh);

  // ---------------------------------------------------------------------------
  // 5. Fine Inner Gimbal, Vernier Arc & Architectural Reticle Hub
  // ---------------------------------------------------------------------------
  const gimbalRingGeo = trackGeo(new THREE.TorusGeometry(1.24, 0.026, 12, 56));
  const gimbalMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0x26243d,
      metalness: 0.9,
      roughness: 0.28,
      normalMap: textures.brushedNormal,
            normalScale: new THREE.Vector2(0.12, 0.12),
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );
  const gimbalRingMesh = new THREE.Mesh(gimbalRingGeo, gimbalMat);
  gimbalGroup.add(gimbalRingMesh);

  // Recessed smoked-obsidian dial disc (r < 0.92)
  const dialDiscGeo = trackGeo(new THREE.CylinderGeometry(0.88, 0.92, 0.04, 40));
  const dialDiscMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0x121222,
      metalness: 0.85,
      roughness: 0.38,
      normalMap: textures.brushedNormal,
            normalScale: new THREE.Vector2(0.08, 0.08),
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );
  const dialDiscMesh = new THREE.Mesh(dialDiscGeo, dialDiscMat);
  dialDiscMesh.rotation.x = Math.PI * 0.5;
  dialDiscMesh.position.z = -0.08;
  innerGimbalGroup.add(dialDiscMesh);

  // Delicate concentric hairline calibration rings with subtle Z-step spacing (0.018)
  const outerReticleGeo = trackGeo(new THREE.TorusGeometry(0.62, 0.008, 8, 40));
  const innerReticleGeo = trackGeo(new THREE.TorusGeometry(0.34, 0.007, 8, 32));
  // Permanently translucent reticle markings (never sets depthWrite = true)
  const reticleMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9d9ab5,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.24,
      metalness: 0.85,
      roughness: 0.28,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    })
  );
  const outerReticleMesh = new THREE.Mesh(outerReticleGeo, reticleMat);
  outerReticleMesh.position.z = -0.056;
  innerGimbalGroup.add(outerReticleMesh);

  const innerReticleMesh = new THREE.Mesh(innerReticleGeo, reticleMat);
  innerReticleMesh.position.z = -0.038;
  innerGimbalGroup.add(innerReticleMesh);

  // 4 crisp radial hairline crosshair ticks bridging r = 0.18..0.40 around hub center
  const crosshairTickGeo = trackGeo(new THREE.BoxGeometry(0.008, 0.22, 0.008));
  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI * 0.5;
    const tick = new THREE.Mesh(crosshairTickGeo, reticleMat);
    tick.position.set(Math.sin(angle) * 0.29, Math.cos(angle) * 0.29, -0.047);
    tick.rotation.z = -angle;
    innerGimbalGroup.add(tick);
  }

  // Central dark smoked amethyst metallic cabochon jewel + machined titanium bezel collar
  const cabochonGeo = trackGeo(new THREE.SphereGeometry(0.115, 20, 14));
  const cabochonMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0x2d1f5c,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.26,
      metalness: 0.82,
            roughness: 0.18,
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );
  const cabochonMesh = new THREE.Mesh(cabochonGeo, cabochonMat);
  cabochonMesh.position.z = -0.048;
  cabochonMesh.scale.set(1, 1, 0.42);
  innerGimbalGroup.add(cabochonMesh);

  const bezelCollarGeo = trackGeo(new THREE.TorusGeometry(0.125, 0.014, 10, 32));
  const bezelCollarMesh = new THREE.Mesh(bezelCollarGeo, titaniumMat);
  bezelCollarMesh.position.z = -0.048;
  innerGimbalGroup.add(bezelCollarMesh);

  // Slender iris-accented partial vernier arc inside the gimbal
  const vernierArcGeo = trackGeo(new THREE.TorusGeometry(1.04, 0.015, 10, 48, Math.PI * 1.35));
  const vernierMat = trackSolidMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b87f5,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.55,
      metalness: 0.72,
            roughness: 0.2,
      transparent: true,
      depthWrite: true,
      opacity: 1,
    })
  );
  const vernierArcMesh = new THREE.Mesh(vernierArcGeo, vernierMat);
  vernierGroup.add(vernierArcMesh);

  // Twin faceted tapered gimbal trunnion needles along X axis
  const trunnionGeo = trackGeo(new THREE.CylinderGeometry(0.006, 0.016, 0.18, 6));
  const leftTrunnion = new THREE.Mesh(trunnionGeo, gimbalMat);
  leftTrunnion.rotation.z = Math.PI * 0.5;
  leftTrunnion.position.set(-1.31, 0, 0);
  gimbalGroup.add(leftTrunnion);

  const rightTrunnion = new THREE.Mesh(trunnionGeo, gimbalMat);
  rightTrunnion.rotation.z = -Math.PI * 0.5;
  rightTrunnion.position.set(1.31, 0, 0);
  gimbalGroup.add(rightTrunnion);

  // Inner core sleek faceted architectural caliper needles
  const innerPinGeo = trackGeo(new THREE.CylinderGeometry(0.003, 0.014, 0.24, 4));
  const topPin = new THREE.Mesh(innerPinGeo, vernierMat);
  topPin.position.set(0, 1.13, 0);
  topPin.rotation.set(0, Math.PI * 0.25, Math.PI);
  gimbalGroup.add(topPin);

  const bottomPin = new THREE.Mesh(innerPinGeo, vernierMat);
  bottomPin.position.set(0, -1.13, 0);
  bottomPin.rotation.set(0, Math.PI * 0.25, 0);
  gimbalGroup.add(bottomPin);

  const dissolveUniforms = createMorphDissolveUniforms({
    mode: 2,
    span: 1.85,
    noiseScale: 1.75,
    edgeWidth: 0.10,
  });
  patchMaterialsWithDissolve(solidMaterials, dissolveUniforms, 'chronometer-v1');

  // Reusable colors and dirty-tracking state for zero idle property churn
  const baseJewelColor = new THREE.Color('#9B87F5');
  const activeJewelColor = new THREE.Color('#C4B5FD');
  const workColor = new THREE.Color();
  let lastAlpha = -1;
  let lastOpaque: boolean | null = null;
  const lastJewelWeights = [-1, -1, -1, -1];

  // ---------------------------------------------------------------------------
  // Choreography Update
  // ---------------------------------------------------------------------------
  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const visible = progress >= 0.440 && progress < 0.648;
    root.visible = visible;
    if (!visible) return;

    // 0.440 - 0.478: Resolve & scale up cleanly inside OCT's converging vortex and Bridge 3->4
    const enterT = smootherstep(0.440, 0.478, progress);
    const fadeIn = enterT;

    // 0.588 - 0.648: Tilt back horizontally (-Math.PI * 0.42) & expand radially around Silicon wafer
    const exitT = smootherstep(0.588, 0.648, progress);
    const fadeOut = 1 - smootherstep(0.598, 0.646, progress);
    const alpha = clamp01(fadeIn * fadeOut);

    // 0.47 - 0.60: Sequential quarter-turn milestone indexing (0 -> 1 -> 2 -> 3)
    const tourT = clamp01((progress - 0.47) / (0.6 - 0.47));
    const milestoneIndex = steppedMilestoneCurve(tourT);
    const wheelAngle = milestoneIndex * Math.PI * 0.5;

    // Entry settle angle and gentle radial exit spin
    const entrySpin = (1 - enterT) * -0.75;
    const exitSpin = exitT * 0.65;
    wheelGroup.rotation.z = wheelAngle + entrySpin + exitSpin;

    // Counter-rotating & smoothly tilting inner gimbal
    gimbalGroup.rotation.z = -wheelAngle * 0.45 - entrySpin * 0.5;
    gimbalGroup.rotation.x = Math.sin(tourT * Math.PI * 2 + time * 0.35) * 0.16 * (1 - exitT * 0.7);
    gimbalGroup.rotation.y = Math.cos(tourT * Math.PI * 2 + time * 0.28) * 0.2 * (1 - exitT * 0.7);

    // Reticle hub soft counter-drift
    innerGimbalGroup.rotation.z = -wheelAngle * 0.15 - time * 0.06;

    // Inner vernier arc smooth precession
    vernierGroup.rotation.z = wheelAngle * 0.28 + time * 0.12;

    // Gyroscope tilt: upright poise during 0.478-0.588, tilting back to -Math.PI * 0.42 over 0.588-0.648
    const basePitch = lerp(-0.08, -Math.PI * 0.42, exitT);
    const parallaxScale = 1 - exitT * 0.65;
    gyroPivot.rotation.x = basePitch + pointer.smoothY * 0.14 * parallaxScale;
    gyroPivot.rotation.y = pointer.smoothX * 0.2 * parallaxScale;
    gyroPivot.rotation.z = -pointer.smoothX * 0.05 * parallaxScale;

    // Responsive scale & position
    const mobileScale = isMobile ? 0.56 : 0.80;
    const enterScale = lerp(0.62, 1.0, enterT);
    const exitScale = lerp(1.0, 1.18, exitT);
    const finalScale = mobileScale * enterScale * exitScale;

    root.scale.setScalar(finalScale);
    const posX = isMobile ? 0 : lerp(0, 0.42, exitT);
    const posY = isMobile ? lerp(0.70, 0.64, exitT) : lerp(0.08, 0.18, exitT);
    const posZ = lerp(-0.35, 0, enterT) + lerp(0, -0.20, exitT);
    root.position.set(posX, posY, posZ);

    // World-space morph dissolve: crystallize inward on entry, dissolve radially outward on exit
    if (progress < 0.52) {
      dissolveUniforms.uMorphMode.value = 2;
      dissolveUniforms.uMorphAmount.value = 1.0 - enterT;
    } else {
      dissolveUniforms.uMorphMode.value = 1;
      dissolveUniforms.uMorphAmount.value = exitT;
    }
    dissolveUniforms.uMorphCenter.value.copy(root.position);

    // Keep solid materials permanently transparent: true to avoid runtime shader recompiles,
    // toggling only depthWrite on plateau (alpha >= 0.995). Never touch glassMat / reticleMat.
    const isOpaque = alpha >= 0.995;
    const effectiveAlpha = isOpaque ? 1 : alpha;
    const alphaChanged = Math.abs(effectiveAlpha - lastAlpha) > 1e-4;

    if (isOpaque !== lastOpaque) {
      for (const mat of solidMaterials) {
        mat.depthWrite = isOpaque;
      }
      lastOpaque = isOpaque;
    }

    if (alphaChanged) {
      titaniumMat.opacity = effectiveAlpha;
      trimMat.opacity = effectiveAlpha;
      trimMat.emissiveIntensity = 0.45 * effectiveAlpha;
      glassMat.opacity = 0.56 * effectiveAlpha;
      glassMat.emissiveIntensity = 0.14 * effectiveAlpha;
      tickMat.opacity = effectiveAlpha;
      pointerMat.opacity = effectiveAlpha;
      pointerMat.emissiveIntensity = 0.55 * effectiveAlpha;
      gimbalMat.opacity = effectiveAlpha;
      dialDiscMat.opacity = effectiveAlpha;
      reticleMat.opacity = 0.72 * effectiveAlpha;
      reticleMat.emissiveIntensity = 0.24 * effectiveAlpha;
      cabochonMat.opacity = effectiveAlpha;
      cabochonMat.emissiveIntensity = 0.26 * effectiveAlpha;
      vernierMat.opacity = effectiveAlpha;
      vernierMat.emissiveIntensity = 0.55 * effectiveAlpha;
      lastAlpha = effectiveAlpha;
    }

    // Highlight active milestone jewel as it aligns with the front-camera index
    const pulseWave = 0.14 + 0.04 * Math.sin(time * 2.6);
    for (let i = 0; i < 4; i++) {
      const dist = Math.abs(milestoneIndex - i);
      const activeWeight = clamp01(1 - dist * 1.45);
      const weightChanged = Math.abs(activeWeight - lastJewelWeights[i]) > 1e-4;

      if (activeWeight === 0 && !weightChanged && !alphaChanged) {
        continue;
      }

      const mat = jewelMats[i];
      const mesh = jewelMeshes[i];

      if (weightChanged || alphaChanged) {
        workColor.copy(baseJewelColor).lerp(activeJewelColor, activeWeight);
        mat.color.copy(workColor);
        mat.emissive.copy(workColor);
        mat.emissiveIntensity = lerp(0.35, 0.95, activeWeight) * effectiveAlpha;
        mat.opacity = effectiveAlpha;
        lastJewelWeights[i] = activeWeight;
      }

      if (activeWeight > 0 || weightChanged) {
        const pulse = 1 + activeWeight * pulseWave;
        mesh.scale.set(0.92 * pulse, 1.0 * pulse, 1.28 * pulse);
      }
    }
  }

  function dispose(): void {
    for (const geo of geometries) {
      geo.dispose();
    }
    for (const mat of materials) {
      mat.dispose();
    }
  }

  return {
    group: root,
    update,
    dispose,
  };
}
