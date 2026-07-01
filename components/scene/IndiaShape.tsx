"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Shape,
  ExtrudeGeometry,
  ShapeGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
  type Group,
  type Mesh,
} from "three";
import {
  INDIA_SHAPE_POINTS,
  EXTRUDE_DEPTH,
} from "@/lib/india-geo";

// ─── Geometry factory helpers (run once per mount, memoised) ──────────────

function buildIndiaShape(): Shape {
  const shape = new Shape();
  const [[x0, y0], ...rest] = INDIA_SHAPE_POINTS;
  shape.moveTo(x0, y0);
  rest.forEach(([x, y]) => shape.lineTo(x, y));
  shape.closePath();
  return shape;
}

const EXTRUDE_OPTIONS = {
  steps: 1,
  depth: EXTRUDE_DEPTH,
  bevelEnabled: true,
  bevelThickness: 0.012,
  bevelSize: 0.008,
  bevelOffset: 0,
  bevelSegments: 2,
} as const;

// ─── Materials (stable references, not recreated per frame) ──────────────

const faceMaterial = new MeshStandardMaterial({
  color: "#0b1428",
  emissive: "#1a3a5c",
  emissiveIntensity: 0.25,
  metalness: 0.25,
  roughness: 0.75,
});

const haloMaterial = new MeshBasicMaterial({
  color: "#d4af6a",
  transparent: true,
  opacity: 0.06,
  depthWrite: false,
});

/**
 * The centrepiece of the hero scene: a premium extruded India silhouette
 * that breathes slowly and drifts with a near-imperceptible idle rotation.
 *
 * Three render layers:
 *   1. Main extruded mesh  — the solid, slightly emissive map face
 *   2. Flat glow pad       — ShapeGeometry behind the map, larger, transparent gold
 *   3. Outer halo shell    — very soft pulsing bloom surrogate
 *
 * No post-processing is used; the glow is achieved with layered transparent
 * geometry so performance stays within the 60-fps budget on mid-tier GPUs.
 */
export function IndiaShape() {
  const groupRef = useRef<Group>(null);
  const haloRef = useRef<Mesh>(null);

  // Geometry — built once and memoised.
  const { extrudeGeo, glowPadGeo } = useMemo(() => {
    const shape = buildIndiaShape();
    return {
      extrudeGeo: new ExtrudeGeometry(shape, EXTRUDE_OPTIONS),
      glowPadGeo: new ShapeGeometry(shape),
    };
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || !haloRef.current) return;
    const t = clock.getElapsedTime();

    // Breathing — very low amplitude, long period (5 s)
    const breathe = 1 + Math.sin(t * (Math.PI * 2) / 5) * 0.008;
    groupRef.current.scale.setScalar(breathe);

    // Idle Y-rotation — max ±1.5° over a 14-second cycle
    groupRef.current.rotation.y = Math.sin(t * (Math.PI * 2) / 14) * 0.026;

    // Halo opacity pulses in sync with the breathe cycle
    const haloMat = haloRef.current.material as MeshBasicMaterial;
    haloMat.opacity = 0.04 + Math.sin(t * (Math.PI * 2) / 5) * 0.025;
  });

  return (
    <group ref={groupRef}>
      {/* ── Layer 1: Flat glow pad — slightly behind and larger ── */}
      <mesh
        ref={haloRef}
        geometry={glowPadGeo}
        material={haloMaterial}
        position={[0, 0, -0.04]}
        scale={[1.035, 1.035, 1]}
      />

      {/* ── Layer 2: Main extruded map body ── */}
      <mesh geometry={extrudeGeo} material={faceMaterial} />
    </group>
  );
}
