import type { Track } from "@/types";

/**
 * Playlist configuration.
 *
 * To enable playback, paste each song's YouTube link into `youtubeUrl`.
 * Supported formats:
 *   https://www.youtube.com/watch?v=VIDEO_ID
 *   https://youtu.be/VIDEO_ID
 *   https://www.youtube.com/shorts/VIDEO_ID
 *   https://music.youtube.com/watch?v=VIDEO_ID
 *
 * Tracks with an empty link stay visible and selectable; the player shows a
 * clear "link not added yet" state instead of failing.
 *
 * Each link was checked against YouTube's public video info (oEmbed) so that
 * every song points to its own video. Song titles follow the linked videos.
 */
export const tracks: Track[] = [
  { id: "motive-akilla", title: "Akılla", artist: "Motive", youtubeUrl: "https://www.youtube.com/watch?v=F5Q8lWLaumo" },
  { id: "manifest-tralala", title: "TRALALA", artist: "Manifest", youtubeUrl: "https://www.youtube.com/watch?v=0rW7Fbm4S7g" },
  { id: "chase-atlantic-meddle-about", title: "Meddle About", artist: "Chase Atlantic", youtubeUrl: "https://www.youtube.com/watch?v=Z7paRh3PPIc" },
  { id: "neighbourhood-reflections", title: "Reflections", artist: "The Neighbourhood", youtubeUrl: "https://www.youtube.com/watch?v=x47TgeRJtH0" },
  { id: "perma-bulamazsin", title: "Bulamazsın", artist: "Perma", youtubeUrl: "https://www.youtube.com/watch?v=QC3iNVCvYlE" },
  { id: "weeknd-blinding-lights", title: "Blinding Lights", artist: "The Weeknd", youtubeUrl: "https://www.youtube.com/watch?v=4NRXx6U8ABQ" },
];
