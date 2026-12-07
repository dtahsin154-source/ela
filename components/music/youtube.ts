/**
 * Minimal YouTube IFrame Player API integration (no dependency).
 * Docs: https://developers.google.com/youtube/iframe_api_reference
 */

export interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  stopVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  loadVideoById(videoId: string): void;
  cueVideoById(videoId: string): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  destroy(): void;
}

interface YTPlayerOptions {
  videoId?: string;
  host?: string;
  width?: string | number;
  height?: string | number;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (e: { target: YTPlayer }) => void;
    onStateChange?: (e: { data: number; target: YTPlayer }) => void;
    onError?: (e: { data: number }) => void;
  };
}

interface YTNamespace {
  Player: new (el: HTMLElement, opts: YTPlayerOptions) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const YT_STATE = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
} as const;

const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

/** Extracts the 11-character video id from any common YouTube URL. Returns null if none. */
export function parseYouTubeId(url: string): string | null {
  const value = url.trim();
  if (!value) return null;
  if (ID_PATTERN.test(value)) return value;
  try {
    const u = new URL(value);
    const host = u.hostname.replace(/^www\.|^m\.|^music\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0] ?? null;
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname === "/watch") id = u.searchParams.get("v");
      else {
        const m = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
        id = m?.[1] ?? null;
      }
    }
    return id && ID_PATTERN.test(id) ? id : null;
  } catch {
    return null;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;

/** Loads the IFrame API script once and resolves when it is ready. */
export function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") return Promise.reject(new Error("No window"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      previous?.();
      if (window.YT) resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    const fail = () => {
      window.clearTimeout(timeout);
      script.remove();
      apiPromise = null;
      reject(new Error("YouTube API failed to load"));
    };
    // Blocked or hanging requests (ad blockers, poor connection) must not leave the player stuck.
    const timeout = window.setTimeout(() => {
      if (!window.YT?.Player) fail();
    }, 15000);
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return apiPromise;
}

export function describeYouTubeError(code: number): string {
  switch (code) {
    case 2:
      return "Bu YouTube bağlantısı geçersiz görünüyor.";
    case 100:
      return "Bu video kaldırılmış ya da gizli.";
    case 101:
    case 150:
      return "Video sahibi bu içeriğin başka sitelerde oynatılmasına izin vermiyor.";
    default:
      return "Bu video burada oynatılamadı.";
  }
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
