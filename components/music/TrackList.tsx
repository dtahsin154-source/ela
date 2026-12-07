"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Track } from "@/types";

interface TrackListProps {
  tracks: Track[];
  ids: (string | null)[];
  activeIndex: number;
  isPlaying: boolean;
  onSelect: (index: number) => void;
}

function Equalizer({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden="true" className="flex h-3.5 items-end gap-[2px]">
      {[0.6, 1, 0.45].map((h, i) => (
        <motion.span
          key={i}
          className="w-[2px] rounded-full bg-crimson"
          initial={{ height: `${h * 100}%` }}
          animate={active && !reduce ? { height: ["30%", "100%", "45%", "80%", "30%"] } : { height: `${h * 60}%` }}
          transition={active && !reduce ? { duration: 1.1, repeat: Infinity, delay: i * 0.15 } : { duration: 0.3 }}
        />
      ))}
    </span>
  );
}

export function TrackList({ tracks, ids, activeIndex, isPlaying, onSelect }: TrackListProps) {
  return (
    <ol className="flex flex-col gap-1">
      {tracks.map((t, i) => {
        const active = i === activeIndex;
        const linked = Boolean(ids[i]);
        return (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={active ? "true" : undefined}
              aria-label={`${t.title} — ${t.artist}${linked ? "" : ", bağlantı eklenmedi"}`}
              className={`group flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors duration-300 ${
                active ? "bg-bone/[0.06]" : "hover:bg-bone/[0.03]"
              }`}
            >
              <span className="flex w-5 shrink-0 justify-center font-editorial text-sm italic text-bone/35">
                {active ? <Equalizer active={isPlaying} /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-[0.95rem] ${active ? "text-bone" : "text-bone/75 group-hover:text-bone"}`}>
                  {t.title}
                </span>
                <span className="block truncate text-xs text-bone/40">{t.artist}</span>
              </span>
              {!linked ? (
                <span className="shrink-0 rounded-full border border-bone/10 px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.15em] text-bone/35">
                  Bağlantı yok
                </span>
              ) : null}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
