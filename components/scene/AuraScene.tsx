"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { IndiaGlobe } from "@/components/scene/IndiaGlobe";
import { CityPulses } from "@/components/scene/CityPulses";
import { ParticleField } from "@/components/scene/ParticleField";
import { CameraRig } from "@/components/scene/CameraRig";

interface AuraSceneProps {
  /** The hero section's DOM ref — defines the scroll range the camera animates across. */
  scrollTriggerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Root 3D canvas for the hero experience: India viewed from orbit, with
 * breathing city pulses and an ambient particle field. Performance is
 * kept conservative (capped DPR, no shadows) since this scene is the
 * very first thing a first-time visitor's GPU has to render.
 */
export function AuraScene({ scrollTriggerRef }: AuraSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.4, 7.2], fov: 45, near: 0.1, far: 100 }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#05050a"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 3, 5]} intensity={1.1} color="#f2c879" />
      <pointLight position={[-6, -2, -4]} intensity={0.3} color="#8b93a7" />

      <Suspense fallback={null}>
        <group rotation={[0.18, 0, 0]}>
          <IndiaGlobe />
          <CityPulses />
        </group>
        <ParticleField />
      </Suspense>

      <CameraRig triggerRef={scrollTriggerRef} />
    </Canvas>
  );
}
