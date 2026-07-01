"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HoverProvider, useHoveredCity } from "@/hooks/useHoveredCity";
import { INDIA_CITIES } from "@/lib/india-geo";

// Load the canvas client-side only — Three.js requires the DOM
const AuraScene = dynamic(
  () => import("@/components/scene/AuraScene").then((m) => m.AuraScene),
  { ssr: false }
);

const cityById = Object.fromEntries(INDIA_CITIES.map((c) => [c.id, c]));

const EASE = [0.16, 1, 0.3, 1] as const;

// ─── Subtitle that reacts to hovered city ────────────────────────────────

/**
 * AnimatePresence swaps the subtitle text whenever the hovered city
 * changes. mode="wait" ensures the outgoing text fully exits before
 * the incoming text enters — no overlap, no flash.
 *
 * The key prop on the motion.p element is critical: it tells Framer
 * Motion these are distinct elements, not the same one being updated,
 * so it triggers enter/exit animations on every city change.
 */
function HeroSubtitle() {
  const { hoveredCityId } = useHoveredCity();
  const city = hoveredCityId ? cityById[hoveredCityId] : null;

  const defaultText = "India's residential market, seen from above.";
  const cityTagline = city ? city.tagline : null;
  const cityMetric  = city ? city.metric  : null;

  return (
    <div className="relative mt-6 h-14 w-full max-w-xl mx-auto" aria-live="polite">
      <AnimatePresence mode="wait">
        {city ? (
          <motion.div
            key={city.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-1"
          >
            <p className="text-balance font-body text-base text-silver-bright sm:text-lg">
              {cityTagline}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              {cityMetric}
            </p>
          </motion.div>
        ) : (
          <motion.p
            key="default"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="absolute inset-0 flex items-center justify-center text-balance font-body text-base text-silver-bright sm:text-lg"
          >
            {defaultText}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Hero typography overlay ──────────────────────────────────────────────

function HeroText() {
  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: EASE }}
        className="mb-5 font-mono text-[11px] uppercase tracking-[0.32em] text-gold/80"
      >
        Magicbricks Research · PropIndex, reimagined
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
        className="text-balance font-display text-5xl leading-[1.05] text-bone sm:text-6xl md:text-7xl"
      >
        India&rsquo;s housing market,
        <br />
        <span className="text-gradient-gold animate-shimmer">seen from above.</span>
      </motion.h1>

      {/* Hover-reactive subtitle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="w-full"
      >
        <HeroSubtitle />
      </motion.div>

      {/* Hover hint — fades out after first interaction */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-silver/40"
      >
        Hover a city to explore
      </motion.p>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver/50">
          Scroll to descend
        </span>
        <span className="h-9 w-px bg-gradient-to-b from-gold/50 to-transparent" />
      </motion.div>
    </div>
  );
}

// ─── Hero root ────────────────────────────────────────────────────────────

/**
 * The Hero section composes:
 *   • HoverProvider  — context that bridges canvas pointer events to DOM
 *   • AuraScene      — R3F Canvas (lazy, SSR-disabled)
 *   • HeroText       — typography overlay that reads from HoverProvider
 *
 * The section is 220 vh tall so the scroll range is long enough for the
 * CameraRig's descent to feel cinematic rather than abrupt.
 * The inner sticky div pins the canvas + typography to the viewport
 * throughout the entire scroll range.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-void-gradient"
    >
      {/* HoverProvider wraps both the Canvas and the text so context
          flows in both directions across the Canvas boundary. */}
      <HoverProvider>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Full-viewport Three.js canvas — positioned absolute */}
          <AuraScene scrollTriggerRef={sectionRef} />

          {/* Depth gradient to keep typography legible over the 3D scene */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/65 via-transparent to-void" />

          <HeroText />
        </div>
      </HoverProvider>
    </section>
  );
}
