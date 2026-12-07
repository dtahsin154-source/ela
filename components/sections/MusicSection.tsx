import { Reveal } from "@/components/animations/Reveal";
import { MusicPlayer } from "@/components/music/MusicPlayer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { tracks } from "@/data/music";

export function MusicSection() {
  return (
    <section id="music" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="II" eyebrow="Müzik" title="Onun şarkıları" intro={content.musicIntro} />
        <Reveal delay={0.1}>
          <MusicPlayer tracks={tracks} />
        </Reveal>
      </div>
    </section>
  );
}
