"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);

/** Access the active Lenis instance from any client component. */
export function useLenisInstance() {
  return useContext(LenisContext);
}

/**
 * Mounts a single Lenis instance for the lifetime of the app, drives it
 * from a shared rAF loop, and keeps GSAP's ScrollTrigger in sync so
 * scroll-driven camera/timeline animations read the correct position.
 *
 * Respects prefers-reduced-motion by disabling smoothing (Lenis falls
 * back to native scroll behavior) rather than removing scroll entirely.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    ensureGsapRegistered();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const instance = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.2,
    });

    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
