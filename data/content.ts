import type { NavItem, SiteContent } from "@/types";

/**
 * All visible copy lives here so it can be edited without touching components.
 * The letter body is Sema's exact message and must not be rewritten.
 */
export const content: SiteContent = {
  name: "ELA",
  subtitle: "Sana özel, küçük bir dünya.",
  welcome:
    "Hoş geldin Ela. Buradaki her şey sen düşünülerek hazırlandı: sevdiğin şeyler, tekrar tekrar dinlediğin şarkılar ve bir arkadaşından birkaç güzel söz.",
  enterLabel: "İçeri gel",
  worldIntro: "Seni sen yapan birkaç güzel şey.",
  musicIntro: "Sana eşlik eden şarkılar. Oynat tuşuna bas ve biraz burada kal.",
  letter: {
    greeting: "Ela,",
    body: "Hayatımda senin gibi bir arkadaşımın olması beni bu hayattaki en şanslı insan yapıyor ve umarım beğenirsin.",
    sender: "Sema",
  },
  ending: {
    message: "İnsanların hayatında olduğu için kendini şanslı hissettiği bir arkadaş olduğun için teşekkür ederim.",
    signature: "Sema",
    replayLabel: "Baştan yaşa",
  },
  secret: {
    hint: "Zambağa üç kez dokun",
    message: "Sırrı buldun. Bazı dostluklar zambaklar gibidir: sessiz, nadir ve unutulmaz.",
  },
};

export const navItems: NavItem[] = [
  { id: "home", label: "Ana sayfa" },
  { id: "world", label: "Onun dünyası" },
  { id: "music", label: "Müzik" },
  { id: "letter", label: "Mektup" },
  { id: "ending", label: "Kapanış" },
];
