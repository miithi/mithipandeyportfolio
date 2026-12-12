import { motion } from "framer-motion";
import { MaskLines, Rise, SectionHead } from "@/components/site/Reveal";
import { BookRecs, TbrShelf } from "@/components/side/Books";
import PhotoStack from "@/components/side/PhotoStack";
import CatGame from "@/components/side/CatGame";
import { useMood } from "@/lib/mood";

export default function OnTheSide() {
  const { look } = useMood();
  return (
    <main data-testid="on-the-side-page" className="mx-auto max-w-[1440px] px-5 pt-28 md:px-10 md:pt-32">
      <div className="flex items-center justify-between"><span className="label">Chapter two</span><span className="label">Books, TBR & the 'gram</span></div>
      <div className="relative mt-8 grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <h1 className="font-display text-[clamp(3.4rem,11vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.035em]">
          <MaskLines testid="on-the-side-heading" lines={["On the", <>side<span className="text-[var(--pink)]">.</span></>]} delay={0.1} />
        </h1>
        <motion.img src={look.cat} alt="Caramel" initial={{ opacity: 0, rotate: -20, y: 30 }} animate={{ opacity: 1, rotate: -6, y: 0 }} transition={{ delay: 0.6, type: "spring", stiffness: 120 }}
          className="w-32 justify-self-end md:w-48" />
      </div>
      <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">When I'm not training models, I'm reading, usually with Caramel asleep on the page I need.</p>

      <section className="mt-24" data-testid="book-recs-section">
        <SectionHead left="Books I'd hand you" right={"recs ♡"} />
        <div className="mt-10"><BookRecs /></div>
      </section>

      <section className="mt-24" data-testid="tbr-section">
        <SectionHead left="Currently on my TBR" right="to be read" />
        <Rise className="mt-6"><TbrShelf /></Rise>
      </section>

      <section className="mt-24" data-testid="social-section">
        <SectionHead left="Off-screen, on-screen" right="Instagram" />
        <div className="mt-12"><PhotoStack /></div>
      </section>
      <CatGame />
    </main>
  );
}
