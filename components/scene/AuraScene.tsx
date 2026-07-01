"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { IndiaShape } from "@/components/scene/IndiaShape";
import { CityMarkers } from "@/components/scene/CityMarkers";
import { NetworkLines } from "@/components/scene/NetworkLines";
import { CloudParticles } from "@/components/scene/CloudParticles";
import { SceneLighting } from "@/components/scene/SceneLighting";
import { CameraRig } from "@/components/scene/CameraRig";
import { useHoveredCity } from "@/hooks/useHoveredCity";

interface AuraSceneProps {
  scrollTriggerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Root R3F canvas for the Sprint-2 hero.
 *
 * Replaces the wireframe globe with a stylised, extruded India silhouette.
 * The map group carries a deliberate tilt (rotation.x = -0.28) so the
 * viewer looks at India from a slightly elevated cinematic angle — the
 * same spatial framing used in Apple's product-reveal renders and
 * Google Earth's default "country view."
 *
 * Performance budget:
 *   • DPR capped at 1.75 (no retina overkill on high-DPI displays)
 *   • No post-processing passes (bloom achieved with layered geometry)
 *   • All geometry and materials built once and memoised
 *   • useFrame mutations only — zero React setState inside the render loop
 */
export function AuraScene({ scrollTriggerRef }: AuraSceneProps) {
  const { setHoveredCityId } = useHoveredCity();

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.5, 5.2], fov: 44, near: 0.1, far: 60 }}
      className="!absolute inset-0"
      // Clear hover when pointer leaves all geometry (enters void)
      onPointerMissed={() => setHoveredCityId(null)}
    >
      <color attach="background" args={["#05050a"]} />

      <SceneLighting />

      <Suspense fallback={null}>
        {/*
          The India group is tilted -0.28 rad on X (top tilts away from
          camera) and +0.03 rad on Y (very slight westward lean) for a
          natural perspective angle. All child scene-space coordinates
          are in this group's local frame.
        */}
        <group rotation={[-0.28, 0.03, 0]}>
          <IndiaShape />
          <NetworkLines />
          <CityMarkers />
          <CloudParticles />
        </group>
      </Suspense>

      <CameraRig triggerRef={scrollTriggerRef} />
    </Canvas>
  );
}
