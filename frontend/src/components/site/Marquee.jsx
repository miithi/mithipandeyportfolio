import { MARQUEE } from "@/data/content";

export default function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div data-testid="editorial-marquee" className="overflow-hidden border-y hair bg-[var(--pink-soft)] py-5 transition-colors duration-700">
      <div className="marquee-track flex w-max">
        {row.map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-[0.9375rem] font-medium uppercase tracking-tight md:text-2xl">
            <span className="px-6 md:px-10">{t}</span>
            <span className="text-[var(--pink-ink)]">✿</span>
          </span>
        ))}
      </div>
    </div>
  );
}
