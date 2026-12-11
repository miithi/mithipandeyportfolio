import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/content";
import { Rise, SectionHead } from "./Reveal";

function Plate({ p, i }) {
  return (
    <motion.figure whileHover={{ rotate: i % 2 ? 1.2 : -1.2, scale: 1.015 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-2xl bg-[var(--surface)] p-6 md:p-8">
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[var(--pink)] opacity-70 transition-colors duration-700" />
      <span className="label relative">{String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
      <div className="relative">
        <p className={`font-display font-extrabold leading-none tracking-tight ${p.stat.length > 6 ? "text-[clamp(2rem,4.5vw,4rem)]" : "text-[clamp(3rem,7vw,6rem)]"}`}>{p.stat}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">{p.statLabel}</p>
      </div>
    </motion.figure>
  );
}

export default function Projects() {
  return (
    <section id="work" data-testid="selected-projects-section" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <SectionHead left="Selected projects" right={`${PROJECTS.length} of ${PROJECTS.length}`} />
      <div>
        {PROJECTS.map((p, i) => (
          <Rise key={p.id} className="border-b hair py-10 md:py-14">
            <div data-testid={`project-row-${p.id}`} className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <h3 className="font-display text-4xl font-bold uppercase tracking-tight md:text-6xl">{p.title}</h3>
                <p className="label mt-3">{p.meta}</p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)]">{p.line}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => <span key={t} className="rounded-full border hair px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em]">{t}</span>)}
                </div>
              </div>
              <Plate p={p} i={i} />
            </div>
          </Rise>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <a href={PROFILE.github} target="_blank" rel="noreferrer" data-testid="all-projects-github"
          className="group flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--bg)] transition-transform hover:-translate-y-0.5">
          More on GitHub <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
        </a>
      </div>
    </section>
  );
}
