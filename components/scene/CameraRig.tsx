"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import type * as THREE from "three";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

interface CameraRigProps {
  /** DOM element whose scroll range drives the camera animation. */
  triggerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Drives the camera from a distant orbit position toward the globe as
 * the user scrolls through the hero section — "The Descent" transition
 * pattern: continuous, never cut, FOV narrowing slightly on approach.
 */
export function CameraRig({ triggerRef }: CameraRigProps) {
  const { camera } = useThree();
  const tweenTarget = useRef({ z: 7.2, fov: 45 });

  useEffect(() => {
    ensureGsapRegistered();
    if (!triggerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(tweenTarget.current, {
        z: 3.6,
        fov: 38,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        onUpdate: () => {
          camera.position.z = tweenTarget.current.z;
          if ("fov" in camera) {
            (camera as THREE.PerspectiveCamera).fov = tweenTarget.current.fov;
            camera.updateProjectionMatrix();
          }
        },
      });
    });

    return () => ctx.revert();
  }, [camera, triggerRef]);

  return null;
}
