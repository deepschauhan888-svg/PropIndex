"use client";

import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { INDIA_CITIES } from "@/lib/india-geo";
import { useHoveredCity } from "@/hooks/useHoveredCity";

interface CameraRigProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

const cityById = Object.fromEntries(INDIA_CITIES.map((c) => [c.id, c]));

const CAM_START = { z: 5.2, fov: 44, baseY: 0.5 };
const CAM_END   = { z: 3.2, fov: 38, baseY: -0.3 };

const HOVER_DRIFT_X = 0.18;
const HOVER_DRIFT_Y = 0.10;

/**
 * Two independent camera influences, composed every frame in useFrame:
 *
 *   1. Scroll influence — GSAP ScrollTrigger writes to scrollTarget ref.
 *      Never animates the camera directly, avoiding conflicts with useFrame.
 *
 *   2. Hover drift — lerps toward the hovered city position (clamped).
 *      Runs entirely inside useFrame, always in sync with the render loop.
 */
export function CameraRig({ triggerRef }: CameraRigProps) {
  const { camera } = useThree();
  const { hoveredCityId } = useHoveredCity();

  const scrollTarget = useRef({ ...CAM_START });
  const hoverTarget  = useRef({ x: 0, y: 0 });
  const hoverCurrent = useRef({ x: 0, y: 0 });

  // ── Scroll-driven descent ──────────────────────────────────────────
  useEffect(() => {
    ensureGsapRegistered();
    if (!triggerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(scrollTarget.current, {
        z: CAM_END.z,
        fov: CAM_END.fov,
        baseY: CAM_END.baseY,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    });

    return () => ctx.revert();
  }, [triggerRef]);

  // ── Per-frame: compose scroll + hover ─────────────────────────────
  useFrame(() => {
    const city = hoveredCityId ? cityById[hoveredCityId] : null;

    hoverTarget.current.x = city
      ? Math.max(-HOVER_DRIFT_X, Math.min(HOVER_DRIFT_X, city.sceneX * 0.12))
      : 0;
    hoverTarget.current.y = city
      ? Math.max(-HOVER_DRIFT_Y, Math.min(HOVER_DRIFT_Y, city.sceneY * 0.07))
      : 0;

    hoverCurrent.current.x +=
      (hoverTarget.current.x - hoverCurrent.current.x) * 0.05;
    hoverCurrent.current.y +=
      (hoverTarget.current.y - hoverCurrent.current.y) * 0.05;

    camera.position.x = hoverCurrent.current.x;
    camera.position.y = scrollTarget.current.baseY + hoverCurrent.current.y;
    camera.position.z = scrollTarget.current.z;

    if ("fov" in camera) {
      const cam = camera as THREE.PerspectiveCamera;
      cam.fov = scrollTarget.current.fov;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}
