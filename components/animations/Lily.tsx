"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, type Transition } from "framer-motion";
import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";

interface LilyProps {
  className?: string;
  /** Delay (seconds) before the bloom begins. */
  delay?: number;
  /** Draw petal outlines first, then fill them (used by the intro). */
  draw?: boolean;
  /** Pointer tilt, hover glow and tap-to-rebloom. */
  interactive?: boolean;
  /** Called on every activation (click / Enter / Space) when interactive. */
  onActivate?: () => void;
  label?: string;
}

const OUTER_PETAL = "M100 100 C 84 82, 78 44, 100 10 C 122 44, 116 82, 100 100 Z";
const INNER_PETAL = "M100 100 C 80 80, 80 52, 100 24 C 120 52, 120 80, 100 100 Z";
const VEIN_OUTER = "M100 96 C 99 70, 99 42, 100 16";
const VEIN_INNER = "M100 96 C 99 74, 99 52, 100 30";

const OUTER_ANGLES = [0, 120, 240];
const INNER_ANGLES = [60, 180, 300];
const STAMEN_ANGLES = [20, 80, 140, 200, 260, 320];

export function Lily({ className, delay = 0, draw = false, interactive = false, onActivate, label }: LilyProps) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const [bloomKey, setBloomKey] = useState(0);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 14 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 14 });

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 24);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 24);
  };
  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };
  const activate = () => {
    if (!interactive) return;
    setBloomKey((k) => k + 1);
    onActivate?.();
  };
  const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  };

  const petalTransition = (i: number): Transition =>
    reduce ? { duration: 0 } : { duration: 1.4, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] };

  const petal = (d: string, vein: string, angle: number, i: number, fill: string) => (
    <g key={`${angle}-${bloomKey}`} transform={`rotate(${angle} 100 100)`}>
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
        initial={reduce ? false : { scaleY: 0.15, scaleX: 0.4, opacity: 0 }}
        animate={{ scaleY: 1, scaleX: 1, opacity: 1 }}
        transition={petalTransition(i)}
      >
        <motion.path
          d={d}
          fill={fill}
          stroke="rgba(232,228,223,0.55)"
          strokeWidth={0.6}
          initial={draw && !reduce ? { pathLength: 0, fillOpacity: 0 } : false}
          animate={{ pathLength: 1, fillOpacity: 1 }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  pathLength: { duration: 1.6, delay: delay + i * 0.1, ease: "easeInOut" },
                  fillOpacity: { duration: 1, delay: delay + 1 + i * 0.08 },
                }
          }
        />
        <path d={vein} fill="none" stroke="rgba(197,31,58,0.28)" strokeWidth={0.8} strokeLinecap="round" />
      </motion.g>
    </g>
  );

  const svg = (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id={`petal-${uid}`} cx="50%" cy="95%" r="95%">
          <stop offset="0%" stopColor="#f3d9dc" />
          <stop offset="28%" stopColor="#f6f2ec" />
          <stop offset="100%" stopColor="#e8e4df" />
        </radialGradient>
        <radialGradient id={`inner-${uid}`} cx="50%" cy="95%" r="95%">
          <stop offset="0%" stopColor="#e9c2c8" />
          <stop offset="30%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eeeae4" />
        </radialGradient>
        <radialGradient id={`halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(232,228,223,0.22)" />
          <stop offset="60%" stopColor="rgba(49,93,173,0.08)" />
          <stop offset="100%" stopColor="rgba(8,9,13,0)" />
        </radialGradient>
      </defs>

      <motion.circle
        cx="100"
        cy="100"
        r="98"
        fill={`url(#halo-${uid})`}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 2, delay }}
        style={{ transformOrigin: "100px 100px" }}
      />

      {OUTER_ANGLES.map((a, i) => petal(OUTER_PETAL, VEIN_OUTER, a, i, `url(#petal-${uid})`))}
      {INNER_ANGLES.map((a, i) => petal(INNER_PETAL, VEIN_INNER, a, i + 3, `url(#inner-${uid})`))}

      <motion.g
        key={`stamens-${bloomKey}`}
        initial={reduce ? false : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 1, delay: delay + 0.9 }}
        style={{ transformOrigin: "100px 100px" }}
      >
        {STAMEN_ANGLES.map((a) => (
          <g key={a} transform={`rotate(${a} 100 100)`}>
            <path d="M100 100 C 101 88, 99 76, 100 66" stroke="#d9cfc4" strokeWidth={0.9} fill="none" />
            <ellipse cx="100" cy="64" rx="2.2" ry="4.6" fill="#8e1d2c" />
          </g>
        ))}
        <path d="M100 100 L 100 58" stroke="#cfd8c4" strokeWidth={1.3} />
        <circle cx="100" cy="57" r="3" fill="#b9c7a9" />
      </motion.g>
    </svg>
  );

  if (!interactive) {
    return (
      <div className={className} aria-hidden={label ? undefined : true} aria-label={label} role={label ? "img" : undefined}>
        {svg}
      </div>
    );
  }

  return (
    <motion.div
      className={`${className ?? ""} cursor-pointer select-none [perspective:800px]`}
      role="button"
      tabIndex={0}
      aria-label={label ?? "Zambak"}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={activate}
      onKeyDown={handleKey}
      whileTap={reduce ? undefined : { scale: 0.96 }}
    >
      <motion.div className="h-full w-full" style={{ rotateX, rotateY }}>
        {svg}
      </motion.div>
    </motion.div>
  );
}
