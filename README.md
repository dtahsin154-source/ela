# ELA — A little world made just for you

A cinematic, single-page digital gift for Ela, from her friend Sema.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion and Lucide React. No backend, database or API keys.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm run start      # serve the production build
npm run lint       # TypeScript check only
```

## Deploying to Vercel

Push the folder to a GitHub repository, import it on vercel.com and click Deploy. No settings or environment variables are needed. You can also run `npx vercel` from this folder.

## Adding the music (YouTube links)

Open `data/music.ts` and paste each song's YouTube link into `youtubeUrl`:

```ts
{ id: "motive-akilla", title: "Akılla", artist: "Motive", youtubeUrl: "https://www.youtube.com/watch?v=..." },
```

`youtube.com/watch?v=`, `youtu.be/`, `music.youtube.com` and `/shorts/` links all work. Until a song has a link, it stays in the playlist with a "No link" tag. Pressing play on it shows a friendly message instead of failing.

Playback uses the official YouTube IFrame Player API on the privacy-enhanced `youtube-nocookie.com` host. The player only loads when the music section comes near the screen. The vinyl and the YouTube video sit side by side, stacked on phones. The vinyl spins while music plays, and the video stays visible at 200×200 px or larger, as YouTube's terms require. Some videos don't allow embedding (YouTube error 101/150). For those, the player says so and shows an "Open on YouTube" link. If the YouTube script is blocked or takes more than 15 seconds to load, an error appears, and pressing play tries again.

## Editing text

All visible text is in `data/`:

| File | What it holds |
| --- | --- |
| `data/content.ts` | Hero text, section intros, the letter, ending message, secret message, navigation |
| `data/world.ts` | The four "Her World" interest cards |
| `data/music.ts` | Playlist and YouTube links |

The letter body is Sema's exact message. Please don't change it without her permission.

## Project structure

```
app/                     layout, page, global styles (theme tokens, grain, progress bar)
components/
  layout/                Experience (page shell, intro/replay), Navigation
  sections/              Intro, Hero, HerWorld, MusicSection, Letter, Ending
  animations/            Lily (animated/interactive SVG), Reveal, TextReveal, AmbientLights
  music/                 MusicPlayer, TrackList, useYouTubePlayer hook, youtube helpers
  ui/                    Button, SectionHeading, Grain, WorldArt (original SVG scenes)
data/                    content, interests, playlist
types/                   shared TypeScript types
public/images/           lily.svg (favicon)
```

## Arcane card detail screen

Clicking the Arcane card (or focusing it with Tab and pressing Enter) plays a short red/blue light flash. Then a detail screen opens with the title, the character image (`public/images/arcane-character.webp`) and a short message. You can close it with the close button, the Esc key, or a click on the dark background. While it's open, keyboard focus stays inside it, and closing it returns focus to the card. The text and image are set in the `detail` field of the Arcane entry in `data/world.ts`. Any other card can get the same behavior by adding a `detail` field. The component is `components/ui/CharacterModal.tsx`.

The character image was supplied by the user for this private gift. It's official artwork from the series, so don't publish the site openly with it unless you have permission.

## Interactions

- Intro: draws a lily and the title, then dissolves. Tap or press Enter/Esc to skip.
- Navigation: smooth-scroll links, active-section indicator, full-screen mobile menu (Esc closes).
- Parallax: ambient red/blue light and the hero lily move with scroll.
- Her World cards: tilt toward the mouse on desktop, artwork zooms, colored glow.
- Music: play/pause, previous (restarts the song if more than 3 s in), next, seekable progress bar, track list selection, auto-advance at song end.
- Letter: sealed envelope, then "Open the letter" reveals the message word by word with Sema's signature.
- Ending: interactive lily (tilt, re-bloom, petal burst). Tap it three times for the secret message. "Replay the experience" restarts from the intro.
- Reduced motion: respected everywhere (OS setting). Parallax, tilt, grain and loops turn off, and the intro shortens.

## Assets and copyright

All artwork is original SVG/CSS made for this project: the lily, the night castle, the toy bricks, and the two-level city. No franchise characters, logos, posters or official imagery are used. The interest names appear only as text. No music or artwork is downloaded or bundled. Music plays from YouTube embeds. Fonts (Cormorant Garamond, Inter, Playfair Display) are open-source (SIL OFL) and are bundled through `@fontsource`, so they don't depend on Google Fonts at runtime.

## Known limitations / missing information

- **YouTube links**: all six songs have links, and each one was checked against YouTube's video info. The controls were tested with a simulated YouTube API, because YouTube can't be reached from the build environment. Play each song once on the live site to make sure embedding is allowed.
- **Song titles**: they follow the linked videos (Manifest: "TRALALA", Chase Atlantic: "Meddle About", The Neighbourhood: "Reflections").
- **GTA character**: left out on purpose. No reference image or exact character name was provided. To add one, add an entry in `data/world.ts` and a new art kind in `components/ui/WorldArt.tsx`.
- Browsers may block autoplay on the very first tap if YouTube hasn't finished loading (mostly iOS). Tapping play again, or tapping the video, starts it.
