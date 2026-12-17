"use client";

import { motion } from "framer-motion";
import { scrollEase, scrollViewport } from "@/lib/motion";

type SectionHeadingProps = {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

const headingContainer = {
  /* opacity 1 so content stays visible if JS/hydration is delayed (e.g. asset load issues) */
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.02 },
  },
};

const headingItem = {
  hidden: { opacity: 1, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: scrollEase },
  },
};

export default function SectionHeading({
  badge,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={scrollViewport}
      variants={headingContainer}
      className={align === "center" ? "text-center" : "text-left"}
    >
      {badge && (
        <motion.span
          variants={headingItem}
          className="eyebrow mb-4"
        >
          {badge}
        </motion.span>
      )}
      <motion.h2
        variants={headingItem}
        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.1] text-balance"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={headingItem}
          className={`mt-5 text-lg text-muted max-w-2xl leading-relaxed text-pretty ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
