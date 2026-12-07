"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ExternalLink, Loader2, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useCallback, useMemo, useRef, useState, type CSSProperties } from "react";
import { Lily } from "@/components/animations/Lily";
import type { Track } from "@/types";
import { TrackList } from "./TrackList";
import { useYouTubePlayer } from "./useYouTubePlayer";
import { formatTime, parseYouTubeId } from "./youtube";

function ControlButton({
  label,
  onClick,
  children,
  primary = false,
  disabled = false,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  primary?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={
        primary
          ? "inline-flex h-16 w-16 items-center justify-center rounded-full bg-bone text-ink shadow-[0_0_50px_-10px_rgba(232,228,223,0.55)] transition-transform duration-300 hover:scale-105 active:scale-95"
          : "inline-flex h-12 w-12 items-center justify-center rounded-full text-bone/70 transition-colors duration-300 hover:bg-bone/[0.06] hover:text-bone active:scale-95"
      }
    >
      {children}
    </button>
  );
}

export function MusicPlayer({ tracks }: { tracks: Track[] }) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const nearView = useInView(rootRef, { once: true, margin: "400px 0px" });
  const [index, setIndex] = useState(0);

  const ids = useMemo(() => tracks.map((t) => parseYouTubeId(t.youtubeUrl)), [tracks]);
  const track = tracks[index];
  const videoId = ids[index] ?? null;
  const linkedCount = ids.filter(Boolean).length;

  const next = useCallback(() => setIndex((i) => (i + 1) % tracks.length), [tracks.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + tracks.length) % tracks.length), [tracks.length]);

  const player = useYouTubePlayer({ videoId, preload: nearView, onEnded: next });

  const handlePrev = () => {
    // Like most players: restart the song if we're more than 3s in.
    if (player.currentTime > 3 && videoId) player.seek(0);
    else {
      if (player.isPlaying) player.armAutoplay();
      prev();
    }
  };
  const handleNext = () => {
    if (player.isPlaying) player.armAutoplay();
    next();
  };
  const select = (i: number) => {
    if (i === index) {
      if (player.isPlaying) player.pause();
      else player.play();
      return;
    }
    // If two entries share a YouTube URL, changing the selected row does not
    // change videoId and the player hook has nothing to load. Resume it here.
    if (ids[i] && ids[i] === videoId) {
      setIndex(i);
      if (!player.isPlaying) player.play();
      return;
    }
    player.armAutoplay();
    setIndex(i);
  };
  const toggle = () => (player.isPlaying ? player.pause() : player.play());

  const progress = player.duration > 0 ? (player.currentTime / player.duration) * 100 : 0;
  const canSeek = player.hasPlayer && !!videoId && player.duration > 0;
  const showVideo = player.hasPlayer && !!videoId && player.status !== "error";

  let statusText: string | null = null;
  if (player.status === "unavailable") statusText = "Bu şarkının YouTube bağlantısı henüz eklenmedi.";
  else if (player.status === "error") statusText = player.error;
  else if (player.status === "loading") statusText = "YouTube yükleniyor…";

  return (
    <div ref={rootRef} className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
      {/* Now playing */}
      <div className="relative overflow-hidden rounded-[1.5rem] border border-bone/[0.08] bg-surface/80 p-4 backdrop-blur-md sm:p-6">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-crimson/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-azure/25 blur-3xl" />

        {/* Visual area: the vinyl (spins while music plays) next to the YouTube player.
            The player must stay visible and at least 200×200px under YouTube's terms. */}
        <div className="relative grid overflow-hidden rounded-[1rem] bg-ink sm:grid-cols-2">
          <div className="relative flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_50%_60%,#1a1e2b_0%,#08090d_75%)] sm:aspect-auto sm:min-h-[260px]">
            <motion.div
              className="relative aspect-square h-[74%] max-h-[220px] rounded-full border border-bone/10 bg-[repeating-radial-gradient(circle,#0c0d12_0px,#0c0d12_2px,#14161e_3px,#14161e_4px)] shadow-[0_0_60px_-10px_rgba(197,31,58,0.45)] sm:h-auto sm:w-[70%]"
              animate={player.isPlaying && !reduce ? { rotate: 360 } : { rotate: 0 }}
              transition={player.isPlaying ? { duration: 8, repeat: Infinity, ease: "linear" } : { duration: 0.6 }}
            >
              <Lily className="absolute inset-[30%]" />
            </motion.div>
          </div>

          <div className="relative h-[220px] border-t border-bone/[0.06] bg-black sm:h-auto sm:min-h-[260px] sm:border-l sm:border-t-0">
            <div
              ref={player.mountRef}
              className={`absolute inset-0 transition-opacity duration-700 [&_iframe]:h-full [&_iframe]:w-full ${
                showVideo ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
            <AnimatePresence>
              {!showVideo ? (
                <motion.div
                  key="video-placeholder"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {player.status === "loading" ? (
                    <Loader2 size={20} strokeWidth={1.5} className="animate-spin text-bone/40" aria-hidden="true" />
                  ) : null}
                  <p className="text-xs leading-relaxed text-bone/40">
                    {player.status === "error" ? "Video oynatılamadı" : player.status === "loading" ? "Video yükleniyor…" : "Video burada açılacak"}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        <div className="relative mt-6 px-1">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-mist">
            Şimdi çalıyor · {index + 1}/{tracks.length}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="mt-2 truncate font-display text-[2.1rem] font-light leading-tight text-bone sm:text-[2.6rem]">
                {track.title}
              </h3>
              <p className="text-sm text-bone/55">{track.artist}</p>
            </motion.div>
          </AnimatePresence>

          {/* Progress */}
          <div className="mt-5">
            <input
              type="range"
              className="progress-range"
              min={0}
              max={player.duration || 1}
              step={0.1}
              value={Math.min(player.currentTime, player.duration || 1)}
              onChange={(e) => player.seek(Number(e.target.value))}
              disabled={!canSeek}
              aria-label="Şarkıda ilerle"
              aria-valuetext={`${formatTime(player.currentTime)} / ${formatTime(player.duration)}`}
              style={{ "--progress": `${progress}%` } as CSSProperties}
            />
            <div className="flex justify-between text-[0.7rem] tabular-nums text-bone/40">
              <span>{formatTime(player.currentTime)}</span>
              <span>{player.duration > 0 ? formatTime(player.duration) : "--:--"}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-3 flex items-center justify-center gap-5 sm:gap-7">
            <ControlButton label="Önceki şarkı" onClick={handlePrev}>
              <SkipBack size={20} strokeWidth={1.5} />
            </ControlButton>
            <ControlButton label={player.isPlaying ? "Duraklat" : "Oynat"} onClick={toggle} primary disabled={!videoId}>
              {player.status === "loading" || player.status === "buffering" ? (
                <Loader2 size={22} strokeWidth={1.75} className="animate-spin" />
              ) : player.isPlaying ? (
                <Pause size={22} strokeWidth={1.75} fill="currentColor" />
              ) : (
                <Play size={22} strokeWidth={1.75} fill="currentColor" className="translate-x-[1px]" />
              )}
            </ControlButton>
            <ControlButton label="Sonraki şarkı" onClick={handleNext}>
              <SkipForward size={20} strokeWidth={1.5} />
            </ControlButton>
          </div>

          <p aria-live="polite" className="mt-4 min-h-[1.25rem] text-center text-xs leading-relaxed text-bone/45">
            {statusText}
            {player.status === "error" && track.youtubeUrl ? (
              <>
                {" "}
                <a
                  href={track.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-bone/80 underline decoration-bone/30 underline-offset-4 hover:text-bone"
                >
                  YouTube'da aç <ExternalLink size={12} />
                </a>
              </>
            ) : null}
          </p>
        </div>
      </div>

      {/* Playlist */}
      <div className="rounded-[1.5rem] border border-bone/[0.08] bg-surface/60 p-3 backdrop-blur-md sm:p-4">
        <div className="flex items-baseline justify-between px-3 pb-3 pt-2">
          <p className="font-display text-2xl font-light text-bone">Şarkı listesi</p>
          <p className="text-[0.65rem] uppercase tracking-[0.25em] text-mist">{tracks.length} şarkı</p>
        </div>
        <TrackList tracks={tracks} ids={ids} activeIndex={index} isPlaying={player.isPlaying} onSelect={select} />
        {linkedCount < tracks.length ? (
          <p className="px-3 pb-2 pt-4 text-[0.7rem] leading-relaxed text-bone/35">
            {linkedCount === 0
              ? "YouTube bağlantıları eklendiğinde şarkılar burada çalacak."
              : `${tracks.length - linkedCount} şarkı için YouTube bağlantısı eklenmesi gerekiyor.`}
          </p>
        ) : null}
      </div>
    </div>
  );
}
