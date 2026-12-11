import { EXPERIENCE } from "@/data/content";
import { Rise, SectionHead } from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" data-testid="experience-section" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
      <SectionHead left="Work experience" right={`${EXPERIENCE.length} roles, newest first`} />
      <ol data-testid="experience-timeline" className="mt-10 space-y-5">
        {EXPERIENCE.map((r, i) => (
          <li key={r.title} data-testid="experience-block">
            <Rise delay={i * 0.06}>
              <div className="grid gap-5 rounded-2xl border hair p-6 transition-colors duration-300 hover:bg-[var(--pink-soft)] md:grid-cols-[200px_1fr_1.4fr] md:gap-10 md:p-10">
                <div>
                  <p className="label text-[var(--pink-ink)]">{r.when}</p>
                  <p className="label mt-1">{r.where}</p>
                </div>
                <div>
                  <h3 className="font-display text-3xl font-medium uppercase leading-none tracking-tight md:text-[2.6rem]">{r.title}</h3>
                  <p className="mt-3 text-lg">{r.org}</p>
                </div>
                <p className="leading-relaxed text-[var(--muted)]">{r.line}</p>
              </div>
            </Rise>
          </li>
        ))}
      </ol>
    </section>
  );
}
