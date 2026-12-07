"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Fixed, page-wide atmospheric light. Red and blue glows drift slowly and
 * shift with scroll (subtle parallax). Pure CSS gradients: no images.
 */
export function AmbientLights() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const redY = useTransform(scrollYProgress, [0, 1], ["-10%", "40%"]);
  const blueY = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);
  const redX = useTransform(scrollYProgress, [0, 0.5, 1], ["-20%", "10%", "-10%"]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 top-0 h-[70vmax] w-[70vmax] rounded-full opacity-[0.22] blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(197,31,58,0.9) 0%, rgba(197,31,58,0) 62%)",
          y: reduce ? 0 : redY,
          x: reduce ? 0 : redX,
        }}
      />
      <motion.div
        className="absolute -right-1/4 bottom-0 h-[75vmax] w-[75vmax] rounded-full opacity-[0.2] blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(49,93,173,0.95) 0%, rgba(49,93,173,0) 62%)",
          y: reduce ? 0 : blueY,
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,9,13,0)_0%,rgba(8,9,13,0.85)_85%)]" />
    </div>
  );
}
