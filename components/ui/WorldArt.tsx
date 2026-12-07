"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Lily } from "@/components/animations/Lily";
import type { WorldArtKind } from "@/types";

/* Deterministic pseudo-random points so server and client render identically. */
function seeded(count: number, seed: number) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => ({ x: rand() * 400, y: rand() * 170, r: 0.4 + rand() * 1.1, o: 0.3 + rand() * 0.7 }));
}

const STARS = seeded(46, 7);

function Stars({ twinkle }: { twinkle: boolean }) {
  return (
    <g>
      {STARS.map((s, i) => (
        <motion.circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#e8e4df"
          initial={{ opacity: s.o }}
          animate={twinkle ? { opacity: [s.o, s.o * 0.25, s.o] } : undefined}
          transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.4 }}
        />
      ))}
    </g>
  );
}

function Castle({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="castle-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070d" />
          <stop offset="70%" stopColor="#13234a" />
          <stop offset="100%" stopColor="#1d3567" />
        </linearGradient>
        <radialGradient id="castle-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(232,228,223,0.35)" />
          <stop offset="100%" stopColor="rgba(232,228,223,0)" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#castle-sky)" />
      <Stars twinkle={animate} />
      <circle cx="318" cy="62" r="46" fill="url(#castle-moon)" />
      <circle cx="318" cy="62" r="17" fill="#e8e4df" />
      <circle cx="326" cy="56" r="15" fill="#0b1226" />
      {/* distant hills */}
      <path d="M0 236 Q 80 200 160 226 T 300 214 T 400 222 V300 H0Z" fill="#0d162d" />
      {/* castle silhouette */}
      <g fill="#06080f">
        <rect x="120" y="170" width="150" height="70" />
        <rect x="132" y="128" width="20" height="70" />
        <path d="M128 130 L142 92 L156 130Z" />
        <rect x="176" y="110" width="26" height="90" />
        <path d="M171 112 L189 64 L207 112Z" />
        <rect x="222" y="138" width="18" height="60" />
        <path d="M218 140 L231 106 L244 140Z" />
        <rect x="250" y="156" width="16" height="50" />
        <path d="M246 158 L258 128 L270 158Z" />
        <rect x="102" y="186" width="22" height="54" />
        <path d="M98 188 L113 158 L128 188Z" />
      </g>
      {/* lit windows */}
      <g fill="#f2c879">
        {[
          [139, 146],
          [186, 128],
          [194, 150],
          [228, 158],
          [256, 172],
          [110, 202],
          [150, 196],
          [210, 196],
          [236, 204],
        ].map(([x, y], i) => (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width="4"
            height="7"
            rx="2"
            initial={{ opacity: 0.85 }}
            animate={animate ? { opacity: [0.85, 0.45, 0.85] } : undefined}
            transition={{ duration: 2.5 + (i % 3), repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </g>
      <path d="M0 252 Q 120 232 220 250 T 400 244 V300 H0Z" fill="#04050a" />
    </svg>
  );
}

function Bricks({ animate }: { animate: boolean }) {
  const brick = (x: number, y: number, w: number, color: string, shade: string, studs: number) => (
    <g>
      <rect x={x} y={y} width={w} height={36} rx={3} fill={color} />
      <rect x={x} y={y + 30} width={w} height={6} rx={2} fill={shade} />
      {Array.from({ length: studs }, (_, i) => {
        const cx = x + (w / studs) * (i + 0.5);
        return (
          <g key={i}>
            <rect x={cx - 9} y={y - 8} width={18} height={10} fill={shade} />
            <ellipse cx={cx} cy={y + 2} rx={9} ry={3.2} fill={shade} />
            <ellipse cx={cx} cy={y - 8} rx={9} ry={3.2} fill={color} />
          </g>
        );
      })}
    </g>
  );
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bricks-bg" cx="50%" cy="65%" r="75%">
          <stop offset="0%" stopColor="#2a0f17" />
          <stop offset="100%" stopColor="#08090d" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bricks-bg)" />
      <ellipse cx="200" cy="262" rx="140" ry="10" fill="rgba(0,0,0,0.6)" />
      {brick(110, 214, 180, "#c51f3a", "#8f1529", 4)}
      {brick(146, 170, 128, "#315dad", "#22427d", 3)}
      {brick(128, 126, 90, "#e8e4df", "#b9b4ad", 2)}
      <motion.g
        initial={{ y: 0, rotate: -8 }}
        animate={animate ? { y: [-4, 6, -4], rotate: [-8, -4, -8] } : undefined}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "275px 80px" }}
      >
        {brick(240, 66, 74, "#c51f3a", "#8f1529", 2)}
      </motion.g>
    </svg>
  );
}

function City({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="city-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1430" />
          <stop offset="55%" stopColor="#1b2a58" />
          <stop offset="78%" stopColor="#4a1426" />
          <stop offset="100%" stopColor="#7a1527" />
        </linearGradient>
        <linearGradient id="city-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(120,170,255,0)" />
          <stop offset="100%" stopColor="rgba(120,170,255,0.35)" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#city-sky)" />
      {/* light beam from the upper city */}
      <motion.path
        d="M196 0 L216 0 L230 150 L182 150Z"
        fill="url(#city-beam)"
        initial={{ opacity: 0.6 }}
        animate={animate ? { opacity: [0.6, 1, 0.6] } : undefined}
        transition={{ duration: 4, repeat: Infinity }}
      />
      {/* upper city: tall slender towers */}
      <g fill="#0e1733">
        <rect x="150" y="80" width="16" height="110" />
        <rect x="172" y="60" width="22" height="130" />
        <path d="M172 60 L183 36 L194 60Z" />
        <rect x="200" y="150" width="30" height="40" />
        <rect x="236" y="92" width="18" height="98" />
        <path d="M236 92 L245 70 L254 92Z" />
        <rect x="262" y="118" width="24" height="72" />
        <rect x="120" y="120" width="22" height="70" />
      </g>
      <g fill="#8fb3ff" opacity="0.8">
        <rect x="180" y="74" width="3" height="5" />
        <rect x="186" y="96" width="3" height="5" />
        <rect x="242" y="108" width="3" height="5" />
        <rect x="156" y="102" width="3" height="5" />
        <rect x="270" y="132" width="3" height="5" />
      </g>
      {/* bridge */}
      <path d="M100 190 Q 200 168 300 190" stroke="#26375f" strokeWidth="3" fill="none" />
      {/* undercity: dense, warm glow */}
      <g fill="#120a10">
        <path d="M0 210 H40 V196 H70 V214 H92 V190 H120 V220 H150 V204 H182 V224 H212 V198 H246 V216 H270 V192 H300 V212 H330 V200 H360 V218 H400 V300 H0Z" />
      </g>
      <g fill="#ff5a6e">
        {[
          [20, 230],
          [54, 220],
          [100, 210],
          [134, 236],
          [196, 240],
          [226, 214],
          [284, 210],
          [314, 228],
          [372, 236],
        ].map(([x, y], i) => (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width="4"
            height="3"
            initial={{ opacity: 0.8 }}
            animate={animate ? { opacity: [0.8, 0.3, 0.8] } : undefined}
            transition={{ duration: 1.8 + (i % 4) * 0.6, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </g>
      <rect y="250" width="400" height="50" fill="url(#city-sky)" opacity="0.35" />
    </svg>
  );
}

function LilyArt() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} className="relative h-full w-full bg-[radial-gradient(circle_at_50%_55%,#1a1f2e_0%,#08090d_70%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_90%,rgba(197,31,58,0.28),transparent_45%),radial-gradient(circle_at_85%_10%,rgba(49,93,173,0.3),transparent_45%)]" />
      {inView ? (
        <Lily className="absolute left-1/2 top-1/2 aspect-square w-[62%] max-w-[260px] -translate-x-1/2 -translate-y-1/2" />
      ) : null}
    </div>
  );
}

export function WorldArt({ kind }: { kind: WorldArtKind }) {
  const reduce = useReducedMotion();
  const animate = !reduce;
  switch (kind) {
    case "castle":
      return <Castle animate={animate} />;
    case "bricks":
      return <Bricks animate={animate} />;
    case "city":
      return <City animate={animate} />;
    case "lily":
      return <LilyArt />;
  }
}
