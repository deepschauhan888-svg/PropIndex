"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { Group, Mesh } from "three";
import { CITY_NODES } from "@/lib/cities-data";
import { latLngToVector3 } from "@/lib/geo";

interface CityPulsesProps {
  radius?: number;
}

/**
 * Renders every tracked city as a pulsing point of light on the globe's
 * surface. Pulse speed and brightness are derived from `strength`, so
 * the strongest markets are visually the most alive — the Golden Thread
 * principle: light intensity is the single metaphor for market strength.
 */
export function CityPulses({ radius = 2.4 }: CityPulsesProps) {
  const groupRef = useRef<Group>(null);

  const nodes = useMemo(
    () =>
      CITY_NODES.map((city) => ({
        ...city,
        position: latLngToVector3(city.lat, city.lng, radius + 0.02),
      })),
    [radius]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    groupRef.current.children.forEach((child, i) => {
      const node = nodes[i];
      if (!node) return;
      const speed = 1.2 + node.strength * 1.4;
      const pulse = 0.65 + Math.sin(t * speed + i * 1.7) * 0.35 * node.strength;
      child.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={groupRef} rotation={[0, 0, 0]}>
      {nodes.map((node) => (
        <CityPulse key={node.id} position={node.position} strength={node.strength} name={node.name} />
      ))}
    </group>
  );
}

function CityPulse({
  position,
  strength,
  name,
}: {
  position: [number, number, number] | { x: number; y: number; z: number };
  strength: number;
  name: string;
}) {
  const meshRef = useRef<Mesh>(null);
  const pos: [number, number, number] = Array.isArray(position)
    ? position
    : [position.x, position.y, position.z];

  const color = strength > 0.85 ? "#f2c879" : strength > 0.65 ? "#d4af6a" : "#8a6f3e";
  const size = 0.025 + strength * 0.025;

  return (
    <mesh ref={meshRef} position={pos}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
      <Html distanceFactor={8} occlude={false} center>
        <span className="pointer-events-none select-none whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.2em] text-gold/70">
          {name}
        </span>
      </Html>
    </mesh>
  );
}
