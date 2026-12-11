import { MaskLines } from "@/components/site/Reveal";
import Projects from "@/components/site/Projects";

export default function Work() {
  return (
    <main data-testid="work-page">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 md:px-10 md:pt-32">
        <div className="flex items-center justify-between"><span className="label">Chapter one</span><span className="label">Projects</span></div>
        <h1 className="mt-8 font-display text-[clamp(3.4rem,11vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.035em]">
          <MaskLines testid="work-page-heading" lines={["Things I", <>built<span className="text-[var(--pink)]">.</span></>]} delay={0.1} />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">Research, systems and side projects — the things I have shipped so far.</p>
      </div>
      <Projects />
    </main>
  );
}
