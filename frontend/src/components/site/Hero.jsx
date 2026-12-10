import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLines } from "./Reveal";
import CatStage from "./CatStage";
import WeatherCard from "./WeatherCard";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -90]);
  return (
    <section data-testid="hero-section" className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-28 md:px-10 md:pt-32">
      <div className="flex items-center justify-between">
        <span className="label">ML + software engineer</span>
        <span className="label">Portfolio, 2026</span>
      </div>
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-x-10 lg:gap-y-0">
        <div className="lg:self-end">
          <h1 className="font-display text-[clamp(4rem,9.5vw,9.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.035em]">
            <MaskLines testid="hero-heading" lines={["Hi, I'm", <>Mithi<span className="text-[var(--pink)]">.</span></>]} delay={0.15} />
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-6 max-w-lg font-mono text-sm leading-relaxed text-[var(--muted)]">
            // I fine-tune LLMs, teach computers to see, and build databases — usually with a cat on my keyboard and a cup of something warm.
          </motion.p>
        </div>
        <motion.div className="lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ y }} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1.2, ease: [0.19, 1, 0.22, 1] }}>
          <CatStage />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="lg:mt-8 lg:self-start">
          <WeatherCard />
        </motion.div>
      </div>
      <div className="mt-10 hidden flex-col items-center gap-3 md:flex">
        <span className="label">Scroll</span>
        <span className="h-12 w-px bg-[var(--line)]" />
      </div>
    </section>
  );
}
