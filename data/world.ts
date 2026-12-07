import type { WorldInterest } from "@/types";

/**
 * Ela's interests. Artwork is original SVG (see components/ui/WorldArt.tsx);
 * no franchise characters, logos or official imagery are used.
 *
 * GTA character: intentionally not included. Add it here once the exact
 * character name or a user-supplied reference image is available.
 */
export const worldInterests: WorldInterest[] = [
  {
    id: "harry-potter",
    title: "Harry Potter",
    kicker: "Hikâyeler",
    description: "Eski şatolar, yıldızlı gökyüzü ve her zaman dönebileceğin bir dünya.",
    art: "castle",
    tone: "blue",
  },
  {
    id: "lego",
    title: "LEGO Yapımı",
    kicker: "Üretmek",
    description: "Sabır, hayal gücü ve parçaları birleştirerek bir şeyler kurmanın keyfi.",
    art: "bricks",
    tone: "red",
  },
  {
    id: "arcane",
    title: "Arcane",
    kicker: "Animasyon",
    description: "İki şehir, ışıldayan tek bir gökyüzü. Cesur renkler, derin hikâyeler, unutulmaz bir tarz.",
    art: "city",
    tone: "mixed",
    detail: {
      title: "En sevdiğin karakteri unutmadık.",
      image: "/images/arcane-character.webp",
      imageWidth: 600,
      imageHeight: 1200,
      imageAlt: "Ela'nın Arcane'deki en sevdiği karakter: kızıl saçlı, kırmızı ceketli, yüzünde VI dövmesi olan kadın",
      message: "Sevdiğin küçük detayları bile unutmadık. Senin için onu da buraya ekledik.",
    },
  },
  {
    id: "lilies",
    title: "Zambaklar",
    kicker: "Onun çiçeği",
    description: "Zarif, sakin ve usulca ışıldayan. Biraz senin gibi.",
    art: "lily",
    tone: "white",
  },
];
