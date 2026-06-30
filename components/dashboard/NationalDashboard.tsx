"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NATIONAL_METRICS, CITY_NODES } from "@/lib/cities-data";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * National-altitude view: the first landing point after the cinematic
 * descent. A placeholder for the full gravity-map City/Locality system —
 * structured as reusable metric cards and a ranked city list so it can
 * be wired to live PropIndex data without restructuring markup.
 */
export function NationalDashboard() {
  return (
    <section id="national" className="relative w-full px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="National altitude"
          title="The market, at a glance."
          description="A composite read of demand, supply, and price movement across every city PropIndex tracks. Descend into any city for the full picture."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NATIONAL_METRICS.map((metric, i) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{metric.label}</CardTitle>
                  <Badge variant={metric.trend === "down" ? "down" : "up"}>
                    {metric.delta}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="font-display text-4xl text-bone">{metric.value}</p>
                  <p className="mt-3 text-sm leading-relaxed text-silver">
                    {metric.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
            Tracked cities, by market strength
          </h3>
          <Card className="divide-y divide-border p-0">
            {[...CITY_NODES]
              .sort((a, b) => b.strength - a.strength)
              .map((city, i) => (
                <motion.div
                  key={city.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.04, ease: EASE }}
                  className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-bone/[0.02]"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-6 font-mono text-xs text-silver/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-lg text-bone">{city.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden w-32 items-center gap-2 sm:flex">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-border-strong">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold-bright"
                          style={{ width: `${city.strength * 100}%` }}
                        />
                      </div>
                    </div>
                    <span className="w-16 text-right font-mono text-sm text-gold-bright">
                      +{city.yoyGrowth.toFixed(1)}%
                    </span>
                  </div>
                </motion.div>
              ))}
          </Card>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="max-w-2xl"
    >
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-gold/80">
        {eyebrow}
      </p>
      <h2 className="text-balance font-display text-4xl text-bone sm:text-5xl">{title}</h2>
      <p className="mt-4 text-balance text-base leading-relaxed text-silver">{description}</p>
    </motion.div>
  );
}
