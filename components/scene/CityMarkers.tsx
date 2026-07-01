"use client";

import { useRef, useMemo } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import {
  SphereGeometry,
  MeshBasicMaterial,
  type Mesh,
} from "three";
import { INDIA_CITIES, EXTRUDE_DEPTH, type CityGeoData } from "@/lib/india-geo";
import { useHoveredCity } from "@/hooks/useHoveredCity";

// ─── Shared geometries (one instance for all markers of each ring size) ───

const GEO_CORE = new SphereGeometry(0.024, 12, 12);
const GEO_RING1 = new SphereGeometry(0.052, 10, 10);
const GEO_RING2 = new SphereGeometry(0.095, 8, 8);

// Surface z: front face of the extruded India + small clearance
const SURFACE_Z = EXTRUDE_DEPTH + 0.05;

// ─── Single city marker ────────────────────────────────────────────────────

interface CityMarkerProps {
  city: CityGeoData;
  isHovered: boolean;
  onPointerOver: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut: () => void;
}

/**
 * Three concentric spheres per city:
 *   Core   — always-on solid sphere, scales up on hover
 *   Ring 1 — pulsing glow ring, faster, brighter on hover
 *   Ring 2 — slower, larger outer halo
 *
 * All materials are created per-instance so each marker can have
 * independent opacity values set directly in useFrame without
 * triggering React re-renders.
 */
function CityMarker({ city, isHovered, onPointerOver, onPointerOut }: CityMarkerProps) {
  const coreRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);

  // Each city gets a unique phase so pulses are not in sync
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  // Gold temperature rises with market strength
  const coreColor = city.strength > 0.85 ? "#f2c879" : "#d4af6a";

  // Per-instance materials — created once, mutated each frame
  const coreMat = useMemo(
    () => new MeshBasicMaterial({ color: coreColor }),
    [coreColor]
  );
  const ring1Mat = useMemo(
    () => new MeshBasicMaterial({ color: "#d4af6a", transparent: true, depthWrite: false }),
    []
  );
  const ring2Mat = useMemo(
    () => new MeshBasicMaterial({ color: "#d4af6a", transparent: true, depthWrite: false }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + phase;
    // Pulse: 0 → 1 → 0 every ~2.5 s
    const pulse = Math.max(0, Math.sin(t * 1.25)) ** 1.5;

    if (coreRef.current) {
      const targetScale = isHovered ? 1.8 : 1.0;
      coreRef.current.scale.setScalar(
        coreRef.current.scale.x + (targetScale - coreRef.current.scale.x) * 0.1
      );
      // Swap colour on hover
      (coreRef.current.material as MeshBasicMaterial).color.setStyle(
        isHovered ? "#f2c879" : coreColor
      );
    }

    if (ring1Ref.current) {
      const maxOpacity = isHovered ? 0.55 : 0.28;
      ring1Mat.opacity = maxOpacity * pulse;
      ring1Ref.current.scale.setScalar(1 + pulse * (isHovered ? 0.55 : 0.35));
    }

    if (ring2Ref.current) {
      const maxOpacity = isHovered ? 0.28 : 0.12;
      ring2Mat.opacity = maxOpacity * pulse;
      ring2Ref.current.scale.setScalar(1 + pulse * (isHovered ? 0.75 : 0.5));
    }
  });

  return (
    <group position={[city.sceneX, city.sceneY, SURFACE_Z]}>
      {/* Invisible hit-area — larger than visual core for easier pointer targeting */}
      <mesh
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Outer halo */}
      <mesh ref={ring2Ref} geometry={GEO_RING2} material={ring2Mat} />
      {/* Inner ring */}
      <mesh ref={ring1Ref} geometry={GEO_RING1} material={ring1Mat} />
      {/* Core */}
      <mesh ref={coreRef} geometry={GEO_CORE} material={coreMat} />
    </group>
  );
}

// ─── Parent: manages all markers, owns pointer state mutation ─────────────

/**
 * Renders all 8 tracked PropIndex cities as pulsing light nodes on the
 * India map surface. Pointer events from each marker flow up to the
 * HoverContext, which both the camera rig and the Hero DOM subtitle read.
 *
 * Uses a clearTimeout debounce (80 ms) when leaving a marker so moving
 * between adjacent cities doesn't flash the "no city" subtitle state.
 */
export function CityMarkers() {
  const { hoveredCityId, setHoveredCityId } = useHoveredCity();
  const clearTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOver = (city: CityGeoData) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (clearTimer.current) clearTimeout(clearTimer.current);
    setHoveredCityId(city.id);
  };

  const handleOut = () => {
    clearTimer.current = setTimeout(() => setHoveredCityId(null), 80);
  };

  return (
    <>
      {INDIA_CITIES.map((city) => (
        <CityMarker
          key={city.id}
          city={city}
          isHovered={hoveredCityId === city.id}
          onPointerOver={handleOver(city)}
          onPointerOut={handleOut}
        />
      ))}
    </>
  );
}
