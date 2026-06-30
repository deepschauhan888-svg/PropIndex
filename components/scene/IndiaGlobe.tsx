"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

interface GlobeProps {
  radius?: number;
}

/**
 * The base planet mesh: a dim wireframe sphere (the "substrate") plus a
 * soft inner glow shell standing in for India's landmass coming alive.
 * Kept deliberately abstract at orbit distance — detail increases only
 * as the camera approaches, per the Aura LOD discipline.
 */
export function IndiaGlobe({ radius = 2.4 }: GlobeProps) {
  const wireframeRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += delta * 0.035;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <group>
      {/* Solid inner sphere — gives the wireframe something to sit on top of */}
      <mesh>
        <sphereGeometry args={[radius * 0.995, 64, 64]} />
        <meshBasicMaterial color="#020203" />
      </mesh>

      {/* Wireframe shell — the substrate grid */}
      <mesh ref={wireframeRef}>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshBasicMaterial color="#3a3f55" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Soft atmospheric glow */}
      <mesh ref={glowRef} scale={1.04}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color="#d4af6a" transparent opacity={0.04} />
      </mesh>
    </group>
  );
}
