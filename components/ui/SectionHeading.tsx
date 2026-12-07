import { Reveal } from "@/components/animations/Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}

export function SectionHeading({ index, eyebrow, title, intro, align = "left" }: SectionHeadingProps) {
  const center = align === "center";
  return (
    <Reveal className={`mb-12 sm:mb-16 ${center ? "mx-auto text-center" : ""} max-w-2xl`} as="header">
      <p
        className={`mb-5 flex items-center gap-4 text-[0.7rem] uppercase tracking-[0.32em] text-mist ${center ? "justify-center" : ""}`}
      >
        <span className="font-editorial italic tracking-normal text-crimson">{index}</span>
        <span className="h-px w-10 bg-bone/20" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(2.5rem,8vw,4.75rem)] font-light leading-[0.95] tracking-[-0.01em] text-bone">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-base leading-relaxed text-bone/60 sm:text-lg">{intro}</p> : null}
    </Reveal>
  );
}
