"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "World", href: "#world" },
  { label: "National", href: "#national" },
  { label: "Method", href: "#method" },
];

/**
 * A floating, frameless glass navigation island rather than a full-width
 * bar — deliberately avoids "website chrome." Reveals itself once the
 * user has begun moving through the opening sequence, never present
 * during the first frame of Scene 0 (the void) so nothing interrupts
 * the initial breath.
 */
export function FloatingNav() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 80);
  });

  useEffect(() => {
    // Reveal immediately for keyboard/reduced-motion users who may not scroll first.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) setVisible(true);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -16 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed left-1/2 top-5 z-50 w-[min(92vw,720px)] -translate-x-1/2",
        !visible && "pointer-events-none"
      )}
    >
      <nav className="glass-panel flex items-center justify-between rounded-full px-5 py-2.5">
        <a href="#top" className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-breathe" />
          <span className="font-display text-lg tracking-wide text-bone">Aura</span>
        </a>

        <ul className="hidden items-center gap-7 sm:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-silver transition-colors hover:text-gold-bright"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <Button size="sm" variant="outline">
          Enter
        </Button>
      </nav>
    </motion.header>
  );
}
