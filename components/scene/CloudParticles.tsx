"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferGeometry, Float32BufferAttribute, PointsMaterial, type Points } from "three";
import { EXTRUDE_DEPTH } from "@/lib/india-geo";

const PARTICLE_COUNT = 220;
const X_RANGE: [number, number] = [-1.65, 1.8];
const Y_RANGE: [number, number] = [-1.65, 1.85];
const Z_BASE  = EXTRUDE_DEPTH + 0.08;
const Z_SPREAD = 0.22;

/**
 * A sparse field of silver particles floating just above the India map.
 * Positions are mutated directly on the BufferAttribute each frame
 * (no React state) so this never triggers a re-render.
 *
 * Particle count: 220 — low enough to be imperceptible on the GPU budget,
 * high enough to read as atmospheric texture.
 */
export function CloudParticles() {
  const pointsRef = useRef<Points>(null);

  const { geometry, material, seeds } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const phases    = new Float32Array(PARTICLE_COUNT * 2);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3]     = X_RANGE[0] + Math.random() * (X_RANGE[1] - X_RANGE[0]);
      positions[i * 3 + 1] = Y_RANGE[0] + Math.random() * (Y_RANGE[1] - Y_RANGE[0]);
      positions[i * 3 + 2] = Z_BASE + Math.random() * Z_SPREAD;
      phases[i * 2]        = Math.random() * Math.PI * 2;
      phases[i * 2 + 1]    = Math.random() * Math.PI * 2;
    }

    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));

    const mat = new PointsMaterial({
      color: "#8b93a7",
      size: 0.009,
      transparent: true,
      opacity: 0.38,
      sizeAttenuation: true,
      depthWrite: false,
    });

    return { geometry: geo, material: mat, seeds: { origin: positions.slice(), phases } };
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t   = clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const px = seeds.phases[i * 2];
      const py = seeds.phases[i * 2 + 1];
      pos[i * 3]     = seeds.origin[i * 3]     + Math.sin(t * 0.08  + px) * 0.04;
      pos[i * 3 + 1] = seeds.origin[i * 3 + 1] + Math.sin(t * 0.065 + py) * 0.035;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <primitive object={geometry} attach="geometry" />
      <primitive object={material} attach="material" />
    </points>
  );
}
