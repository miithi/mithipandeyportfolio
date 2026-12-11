import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SKILLS } from "@/data/content";
import { MOODS } from "@/lib/mood";
import { Rise, SectionHead } from "./Reveal";

const Sticker = ({ src, className, r }) => (
  <motion.img src={src} alt="" aria-hidden="true" drag dragSnapToOrigin whileHover={{ scale: 1.08, rotate: 0 }} style={{ rotate: r }}
    className={`absolute z-10 w-24 cursor-grab object-contain drop-shadow-lg md:w-32 ${className}`} />
);

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <SectionHead left="About me" right="MS CS, San José State, 2026" />
      <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
        <Rise>
          <h2 className="font-display text-5xl font-extrabold uppercase tracking-tight md:text-7xl">Hi, I'm Mithi.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            I just wrapped my <strong className="text-[var(--ink)]">MS in Computer Science</strong> at <strong className="text-[var(--ink)]">San José State</strong>. I work where <strong className="text-[var(--ink)]">machine learning</strong> meets real systems, such as fine-tuning LLMs, running them on tiny edge devices, teaching models, building systems for interdisciplinary fields and publishing my work!
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            <strong className="text-[var(--ink)]">Off the keyboard</strong>, I'm a cat person through and through (meet Caramel →), I pick my drink by the weather, and I'm always one chapter into a book. <Link to="/on-the-side" data-testid="about-on-the-side-link" className="font-cute text-xl text-[var(--pink-ink)] underline decoration-wavy underline-offset-4">peek at my bookshelf</Link>
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3">
            {SKILLS.map((s) => (
              <div key={s.k} data-testid={`skills-${s.k.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="rounded-2xl border hair p-4 transition-colors duration-300 hover:bg-[var(--pink-soft)]">
                <p className="label text-[var(--ink)]">{s.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.v.join(" · ")}</p>
              </div>
            ))}
          </div>
        </Rise>
        <Rise delay={0.1} className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-[2rem] border hair bg-[var(--surface)]">
            <div className="flex items-center gap-1.5 border-b hair px-4 py-3">
              <i className="h-2.5 w-2.5 rounded-full bg-[#E28299]" /><i className="h-2.5 w-2.5 rounded-full bg-[#F3C068]" /><i className="h-2.5 w-2.5 rounded-full bg-[#8FB59D]" />
              <span className="ml-3 font-mono text-[11px] text-[var(--muted)]">caramel.jpeg — the real one</span>
            </div>
            <div className="aspect-[4/5] overflow-hidden" style={{ clipPath: "inset(0 round 0 0 2rem 2rem)" }}>
              <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 0.8 }} src="/assets/caramel_photo.jpg" alt="Caramel, Mithi's grey tabby, lying sideways and staring at the camera" className="h-full w-full object-cover" style={{ objectPosition: "35% 50%" }} data-testid="caramel-photo" />
            </div>
          </div>
          <p className="mt-3 font-mono text-xs text-[var(--muted)]">~/mithi $ cat caramel --mood=unbothered</p>
          <Sticker src={MOODS.rain.drink} className="-left-10 top-10" r={-12} />
          <Sticker src={MOODS.sunny.drink} className="-right-8 top-1/3" r={10} />
          <Sticker src={MOODS.cold.drink} className="-bottom-6 -left-6" r={8} />
        </Rise>
      </div>
    </section>
  );
}
