"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion } from "framer-motion";

const AuraScene = dynamic(
  () => import("@/components/scene/AuraScene").then((mod) => mod.AuraScene),
  { ssr: false }
);

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The opening sequence: a tall scroll region (220vh) over which the
 * camera descends from orbit toward the globe (driven inside AuraScene
 * via CameraRig), while headline typography reveals in three staggered
 * beats — wonder, then context, then the call to descend further.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-void-gradient"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <AuraScene scrollTriggerRef={sectionRef} />

        {/* Vignette to keep typography legible over the scene */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void" />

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
            <span className="text-gradient-gold animate-shimmer bg-clip-text">
              seen from above.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
            className="mx-auto mt-6 max-w-xl text-balance font-body text-base text-silver-bright sm:text-lg"
          >
            A living intelligence platform built on PropIndex — every city a
            living signal, every number a place you can descend into.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="absolute bottom-10 flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver/70">
              Scroll to descend
            </span>
            <span className="h-9 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
