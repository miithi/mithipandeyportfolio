import { useState } from "react";
import { motion } from "framer-motion";
import { BOOK_RECS, TBR } from "@/data/content";
import { Rise } from "@/components/site/Reveal";

const Cover = ({ b, className = "" }) => (
  <div className={`relative overflow-hidden rounded-r-lg rounded-l-sm shadow-[0_20px_34px_-18px_rgba(23,19,14,0.55)] ${className}`}>
    <img src={b.cover} alt={`${b.title} by ${b.author}`} className="h-full w-full object-cover" loading="lazy" />
    <span className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/25 to-transparent" />
  </div>
);

export function BookRecs() {
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-14">
      {BOOK_RECS.map((b, i) => (
        <Rise key={b.title} delay={i * 0.08}>
          <motion.article whileHover="hover" data-testid={`book-rec-${i}`} className="grid grid-cols-[140px_1fr] items-center gap-6 rounded-3xl p-5 md:grid-cols-[180px_1fr] md:p-7" style={{ background: `${b.color}55` }}>
            <motion.div variants={{ hover: { rotate: i % 2 ? 3 : -3, y: -6 } }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
              <Cover b={b} className="aspect-[2/3]" />
            </motion.div>
            <div>
              <span className="label">Rec 0{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-tight md:text-3xl">{b.title}</h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--muted)]">{b.author}</p>
              <p className="mt-4 font-cute text-xl text-[var(--pink-ink)]">mithi-approved ♡</p>
            </div>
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
      <div className="flex items-end justify-center gap-4 px-2 pt-10 md:gap-10">
        {TBR.map((b, i) => (
          <motion.button key={b.title} onClick={() => setPicked(picked === i ? null : i)} data-testid={`tbr-book-${i}`}
            animate={{ y: picked === i ? -26 : 0, rotate: picked === i ? 0 : [-3, 2, -1][i % 3] }} whileHover={{ y: -12 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }} className="w-[28%] max-w-[180px]">
            <Cover b={b} className="aspect-[2/3]" />
          </motion.button>
        ))}
      </div>
      <div className="h-3 rounded-sm bg-[#C69C72] shadow-[0_8px_16px_-6px_rgba(23,19,14,0.4)]" />
      <p data-testid="tbr-picked" className="mt-4 min-h-[1.5rem] text-center font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
        {picked === null ? "tap a book to pull it off the shelf" : `next up: ${TBR[picked].title} · ${TBR[picked].author}`}
      </p>
    </div>
  );
}
