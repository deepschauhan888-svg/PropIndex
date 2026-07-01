"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PointLight, AmbientLight } from "three";
import { INDIA_CITIES } from "@/lib/india-geo";
import { useHoveredCity } from "@/hooks/useHoveredCity";

const cityById = Object.fromEntries(INDIA_CITIES.map((c) => [c.id, c]));

// Default light positions
const DEFAULT_KEY_POS: [number, number, number] = [3.5, 3.0, 4.5];
const DEFAULT_FILL_POS: [number, number, number] = [-4.0, -1.5, 3.0];

/**
 * Three-point light rig:
 *   Key light   — warm gold, dominant. Drifts slightly toward the hovered city.
 *   Fill light  — cool silver, opposite side. Creates the dark-face contrast.
 *   Ambient     — very low base so nothing is pitch-black.
 *
 * On city hover, the key light shifts ±0.5 units in X/Y toward that city
 * using lerp inside useFrame — completely smooth, zero GSAP overhead since
 * lighting updates don't need to sync with the DOM.
 */
export function SceneLighting() {
  const keyRef = useRef<PointLight>(null);
  const fillRef = useRef<PointLight>(null);
  const ambientRef = useRef<AmbientLight>(null);

  const { hoveredCityId } = useHoveredCity();

  useFrame(() => {
    const city = hoveredCityId ? cityById[hoveredCityId] : null;

    if (keyRef.current) {
      const targetX = DEFAULT_KEY_POS[0] + (city ? city.sceneX * 0.35 : 0);
      const targetY = DEFAULT_KEY_POS[1] + (city ? city.sceneY * 0.2 : 0);
      const targetIntensity = city ? 2.0 : 1.4;

      keyRef.current.position.x +=
        (targetX - keyRef.current.position.x) * 0.04;
      keyRef.current.position.y +=
        (targetY - keyRef.current.position.y) * 0.04;
      keyRef.current.intensity +=
        (targetIntensity - keyRef.current.intensity) * 0.06;
    }

    if (ambientRef.current) {
      const targetIntensity = city ? 0.5 : 0.38;
      ambientRef.current.intensity +=
        (targetIntensity - ambientRef.current.intensity) * 0.05;
    }
  });

  return (
    <>
      {/* Ambient — ensures nothing is lost in total darkness */}
      <ambientLight ref={ambientRef} intensity={0.38} />

      {/* Key light — warm gold, primary source */}
      <pointLight
        ref={keyRef}
        position={DEFAULT_KEY_POS}
        intensity={1.4}
        color="#f2c879"
        distance={18}
        decay={1.8}
      />

      {/* Fill light — cool silver, creates the blue-shadow depth */}
      <pointLight
        ref={fillRef}
        position={DEFAULT_FILL_POS}
        intensity={0.35}
        color="#8b93a7"
        distance={14}
        decay={2}
      />

      {/* Rim / back light — subtle edge separation from background */}
      <directionalLight
        position={[0, -2, -3]}
        intensity={0.12}
        color="#d4af6a"
      />
    </>
  );
}
