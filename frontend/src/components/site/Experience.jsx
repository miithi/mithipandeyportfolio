import { useRef } from "react";
import { EXPERIENCE } from "@/data/content";
import { Rise, SectionHead } from "./Reveal";
import Stickers from "./Stickers";

export default function Experience() {
  const board = useRef(null);
  return (
    <section id="experience" data-testid="experience-section" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
      <SectionHead left="Work experience" right={`${EXPERIENCE.length} roles, newest first`} />
      <p className="mt-6 font-cute text-2xl text-[var(--pink-ink)]">psst, the stickers move. drag them wherever you like ♡</p>
      <div ref={board} data-testid="sticker-board" className="relative py-24 md:py-36">
        <div className="relative">
          <div className="absolute inset-x-0 top-[7px] h-px bg-[var(--ink)] opacity-30" aria-hidden="true" />
          <ol data-testid="experience-timeline" className="flex snap-x gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {EXPERIENCE.map((r, i) => (
              <li key={r.title} data-testid="experience-block" className="w-[82vw] shrink-0 snap-start sm:w-[55vw] lg:w-auto">
                <Rise delay={i * 0.08}>
                  <span className="block h-[15px] w-[15px] rounded-full border-2 border-[var(--ink)] bg-[var(--pink)]" />
                  <div className="mt-6 h-full rounded-2xl border hair bg-[var(--bg)] p-6">
                    <p className="label text-[var(--pink-ink)]">{r.when}</p>
                    <p className="label mt-1">{r.where}</p>
                    <h3 className="mt-4 font-display text-2xl font-medium uppercase leading-none tracking-tight md:text-3xl">{r.title}</h3>
                    <p className="mt-3">{r.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{r.line}</p>
                  </div>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
        <Stickers bounds={board} />
      </div>
    </section>
  );
}
