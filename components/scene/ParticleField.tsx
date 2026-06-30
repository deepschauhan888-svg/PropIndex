"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points as ThreePoints } from "three";
import { BufferAttribute } from "three";

interface ParticleFieldProps {
  count?: number;
  spread?: number;
}

/**
 * A sparse field of slow-drifting points surrounding the globe. Purely
 * ambient (Tier 1 motion per the motion rules) — amplitude is kept low
 * so it reads as "alive" without competing with the city pulses or
 * any Tier 1 typography for attention.
 */
export function ParticleField({ count = 600, spread = 9 }: ParticleFieldProps) {
  const pointsRef = useRef<ThreePoints>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * spread;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi);
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count, spread]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.008;
      pointsRef.current.rotation.x += delta * 0.002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <primitive attach="attributes-position" object={new BufferAttribute(positions, 3)} />
      </bufferGeometry>
      <pointsMaterial
        color="#8b93a7"
        size={0.018}
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  );
}
