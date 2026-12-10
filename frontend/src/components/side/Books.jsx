import { useState } from "react";
import { motion } from "framer-motion";
import { BOOK_RECS, TBR } from "@/data/content";
import { Rise } from "@/components/site/Reveal";

export function BookRecs() {
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
      {BOOK_RECS.map((b, i) => (
        <Rise key={i} delay={i * 0.06}>
          <motion.article whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }} data-testid={`book-rec-${i}`} className="group">
            <div className="relative aspect-[2/3] overflow-hidden rounded-r-xl rounded-l-sm p-5 shadow-[0_18px_30px_-18px_rgba(23,19,14,0.5)]" style={{ background: b.color }}>
              <span className="absolute inset-y-0 left-2 w-px bg-black/15" />
              <p className="font-display text-xl font-bold uppercase leading-tight text-[#17130E]">{b.title}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#17130E]/70">{b.author}</p>
              <span className="absolute bottom-4 right-4 text-2xl text-[#17130E]/70">♡</span>
            </div>
            <p className="mt-3 font-cute text-lg leading-snug">{b.note}</p>
          </motion.article>
        </Rise>
      ))}
    </div>
  );
}

export function TbrShelf() {
  const [picked, setPicked] = useState(null);
  return (
    <div data-testid="tbr-bookshelf">
      <div className="flex items-end gap-2 overflow-x-auto px-2 pt-6 md:gap-3">
        {TBR.map((b, i) => (
          <motion.button key={i} onClick={() => setPicked(i)} data-testid={`tbr-book-${i}`}
            animate={{ y: picked === i ? -18 : 0 }} whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="relative flex w-12 shrink-0 items-center justify-center rounded-t-md md:w-16" style={{ background: b.color, height: `${b.h * 2.4}px` }}>
            <span className="rotate-180 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] text-[#17130E] [writing-mode:vertical-rl]">{b.title}</span>
          </motion.button>
        ))}
        <span className="mb-1 ml-2 shrink-0 font-cute text-xl">+ more, always</span>
      </div>
      <div className="h-3 rounded-sm bg-[#C69C72] shadow-[0_8px_16px_-6px_rgba(23,19,14,0.4)]" />
      <p data-testid="tbr-picked" className="mt-4 min-h-[1.5rem] font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
        {picked === null ? "tap a spine to pull it off the shelf" : `next up: ${TBR[picked].title}`}
      </p>
    </div>
  );
}
