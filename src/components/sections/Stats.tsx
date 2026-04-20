"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";
import { scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

export default function Stats() {
  return (
    <section className="py-16 border-y border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollViewport}
              transition={{ ...scrollTransition, delay: i * 0.1, ease: scrollEase }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text">{stat.value}</div>
              <div className="mt-2 text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
