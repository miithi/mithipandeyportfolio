import { EXPERIENCE } from "@/data/content";
import { Rise, SectionHead } from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" data-testid="experience-section" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
      <SectionHead left="Work experience" right={`2 tracks, ${EXPERIENCE.reduce((n, c) => n + c.roles.length, 0)} entries`} />
      <div className="grid md:grid-cols-2">
        {EXPERIENCE.map((col, ci) => (
          <div key={col.track} className={`pt-6 ${ci === 0 ? "md:border-r md:pr-10" : "md:pl-10"} hair`}>
            <h3 className="label flex justify-between text-[var(--ink)]"><span>{col.track}</span><span>{col.roles.length} roles</span></h3>
            <ul>
              {col.roles.map((r, i) => (
                <li key={r.title} className="border-b hair py-8">
                  <Rise delay={i * 0.08}>
                    <p className="label">{r.when}</p>
                    <h4 className="mt-3 font-display text-3xl font-medium uppercase leading-none tracking-tight md:text-[2.6rem]">{r.title}</h4>
                    <p className="mt-3 text-lg">{r.org}</p>
                    <p className="mt-2 max-w-lg text-[var(--muted)]">{r.line}</p>
                  </Rise>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
