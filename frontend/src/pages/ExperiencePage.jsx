import { MaskLines } from "@/components/site/Reveal";
import Experience from "@/components/site/Experience";

export default function ExperiencePage() {
  return (
    <main data-testid="experience-page">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 md:px-10 md:pt-32">
        <div className="flex items-center justify-between"><span className="label">Where I have worked</span><span className="label">Research + industry</span></div>
        <h1 className="mt-8 font-display text-[clamp(3.4rem,11vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.035em]">
          <MaskLines testid="experience-page-heading" lines={["Work", <>experience<span className="text-[var(--pink)]">.</span></>]} delay={0.1} />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">The labs and teams I have been part of, most recent first.</p>
      </div>
      <Experience />
    </main>
  );
}
