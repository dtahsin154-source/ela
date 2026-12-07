export type SectionId = "home" | "world" | "music" | "letter" | "ending";

export interface NavItem {
  id: SectionId;
  label: string;
}

export type WorldArtKind = "castle" | "bricks" | "city" | "lily";

/** Optional detail screen opened by clicking a world card. */
export interface WorldDetail {
  title: string;
  /** Path under /public, e.g. /images/arcane-character.webp */
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  message: string;
}

export interface WorldInterest {
  id: string;
  title: string;
  kicker: string;
  description: string;
  art: WorldArtKind;
  /** Which accent light the card leans towards. */
  tone: "red" | "blue" | "mixed" | "white";
  /** When present, the card becomes clickable and opens this detail screen. */
  detail?: WorldDetail;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  /**
   * Full YouTube link for this song, e.g. https://www.youtube.com/watch?v=XXXXXXXXXXX
   * or https://youtu.be/XXXXXXXXXXX. Leave as an empty string until the link is known.
   */
  youtubeUrl: string;
}

export interface LetterContent {
  greeting: string;
  body: string;
  sender: string;
}

export interface SiteContent {
  name: string;
  subtitle: string;
  welcome: string;
  enterLabel: string;
  worldIntro: string;
  musicIntro: string;
  letter: LetterContent;
  ending: {
    message: string;
    signature: string;
    replayLabel: string;
  };
  secret: {
    hint: string;
    message: string;
  };
}
