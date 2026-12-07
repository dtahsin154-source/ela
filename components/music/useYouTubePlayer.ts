"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { describeYouTubeError, loadYouTubeApi, YT_STATE, type YTPlayer } from "./youtube";

export type PlayerStatus = "idle" | "loading" | "buffering" | "playing" | "paused" | "unavailable" | "error";

interface Options {
  /** Video id of the current track, or null if no link has been configured. */
  videoId: string | null;
  /** Create the player ahead of time (e.g. once the section is near the viewport). */
  preload: boolean;
  onEnded: () => void;
}

export function useYouTubePlayer({ videoId, preload, onEnded }: Options) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const creatingRef = useRef(false);
  const loadedIdRef = useRef<string | null>(null);
  const wantPlayRef = useRef(false);
  const onEndedRef = useRef(onEnded);
  const videoIdRef = useRef(videoId);

  const [status, setStatus] = useState<PlayerStatus>(videoId ? "idle" : "unavailable");
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasPlayer, setHasPlayer] = useState(false);
  // Counter so a failed load can be retried by pressing play again.
  const [initRequested, setInitRequested] = useState(0);

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);
  useEffect(() => {
    videoIdRef.current = videoId;
  }, [videoId]);

  // Create the player lazily: only once there is a video to show and it is needed.
  useEffect(() => {
    if (!videoId || (!preload && !initRequested)) return;
    if (playerRef.current || creatingRef.current || !mountRef.current) return;
    creatingRef.current = true;
    let cancelled = false;
    setStatus((s) => (s === "playing" ? s : "loading"));

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !mountRef.current) return;
        const target = document.createElement("div");
        mountRef.current.appendChild(target);
        loadedIdRef.current = videoId;
        playerRef.current = new YT.Player(target, {
          videoId,
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1 },
          events: {
            onReady: (e) => {
              readyRef.current = true;
              setHasPlayer(true);
              const wanted = videoIdRef.current;
              if (wanted && wanted !== loadedIdRef.current) {
                loadedIdRef.current = wanted;
                if (wantPlayRef.current) e.target.loadVideoById(wanted);
                else e.target.cueVideoById(wanted);
              } else if (wantPlayRef.current) {
                e.target.playVideo();
              }
              setStatus(wantPlayRef.current ? "buffering" : "idle");
              setDuration(e.target.getDuration() || 0);
            },
            onStateChange: (e) => {
              switch (e.data) {
                case YT_STATE.PLAYING:
                  wantPlayRef.current = true;
                  setError(null);
                  setStatus("playing");
                  break;
                case YT_STATE.PAUSED:
                  setStatus("paused");
                  break;
                case YT_STATE.BUFFERING:
                  setStatus("buffering");
                  break;
                case YT_STATE.CUED:
                  setStatus("idle");
                  break;
                case YT_STATE.ENDED:
                  setStatus("paused");
                  onEndedRef.current();
                  break;
              }
              setDuration(e.target.getDuration() || 0);
            },
            onError: (e) => {
              setError(describeYouTubeError(e.data));
              setStatus("error");
            },
          },
        });
      })
      .catch(() => {
        creatingRef.current = false;
        setError("YouTube'a bağlanılamadı. İnternet bağlantını kontrol edip tekrar dene.");
        setStatus("error");
      });

    return () => {
      cancelled = true;
      // Allow a later run (e.g. React Strict Mode re-mount) to create the player.
      if (!playerRef.current) creatingRef.current = false;
    };
  }, [videoId, preload, initRequested]);

  // Destroy on unmount.
  useEffect(() => {
    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
      creatingRef.current = false;
    };
  }, []);

  // React to track changes.
  useEffect(() => {
    setCurrentTime(0);
    setDuration(0);
    setError(null);
    const player = playerRef.current;
    if (!videoId) {
      if (player && readyRef.current) player.pauseVideo();
      setStatus("unavailable");
      return;
    }
    if (!player || !readyRef.current) {
      setStatus(wantPlayRef.current ? "loading" : "idle");
      if (wantPlayRef.current) setInitRequested((n) => n + 1);
      return;
    }
    if (loadedIdRef.current !== videoId) {
      loadedIdRef.current = videoId;
      if (wantPlayRef.current) {
        player.loadVideoById(videoId);
        setStatus("buffering");
      } else {
        player.cueVideoById(videoId);
        setStatus("idle");
      }
    }
  }, [videoId]);

  // Progress polling while audio is moving.
  useEffect(() => {
    if (status !== "playing" && status !== "buffering") return;
    const tick = () => {
      const p = playerRef.current;
      if (!p || !readyRef.current) return;
      setCurrentTime(p.getCurrentTime() || 0);
      setDuration(p.getDuration() || 0);
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [status]);

  const play = useCallback(() => {
    wantPlayRef.current = true;
    if (!videoIdRef.current) {
      setStatus("unavailable");
      return;
    }
    const p = playerRef.current;
    if (p && readyRef.current) {
      p.playVideo();
      setStatus("buffering");
    } else {
      setStatus("loading");
      setInitRequested((n) => n + 1);
    }
  }, []);

  const pause = useCallback(() => {
    wantPlayRef.current = false;
    const p = playerRef.current;
    if (p && readyRef.current) p.pauseVideo();
    setStatus((s) => (s === "unavailable" || s === "error" ? s : "paused"));
  }, []);

  const seek = useCallback((seconds: number) => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    p.seekTo(seconds, true);
    setCurrentTime(seconds);
  }, []);

  /** Mark that the next track change should start playing automatically. */
  const armAutoplay = useCallback(() => {
    wantPlayRef.current = true;
  }, []);

  const isPlaying = status === "playing" || status === "buffering" || (status === "loading" && wantPlayRef.current);

  return { mountRef, status, error, currentTime, duration, hasPlayer, isPlaying, play, pause, seek, armAutoplay };
}
