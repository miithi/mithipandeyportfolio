import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMood } from "@/lib/mood";
import { meowAndPurr } from "@/lib/meow";

const WORDS = ["meow", "mew!", "mrrraow~"];
const FONTS = [
  "font-cute text-4xl font-bold",
  "font-display text-2xl font-extrabold uppercase tracking-tight",
  "font-mono text-lg lowercase tracking-[0.2em]",
  "font-display text-3xl italic",
];

function Weatherfx({ mood }) {
  if (mood === "sunny") return (
    <svg className="spin-slow absolute inset-0 m-auto h-[115%] w-[115%] opacity-60" viewBox="0 0 200 200" aria-hidden="true">
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x="98" y="2" width="4" height="26" rx="2" fill="#F3C068" transform={`rotate(${i * 22.5} 100 100)`} />)}
    </svg>
  );
  if (mood === "rain") return (
    <div className="absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, i) => <span key={i} className="raindrop" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 13) % 40}%`, animationDelay: `${(i % 7) * 0.16}s` }} />)}
    </div>
  );
  if (mood === "fog") return (
    <div className="absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
      {[18, 42, 66].map((top, i) => (
        <motion.span key={top} className="absolute h-10 w-[70%] rounded-full bg-white/70 blur-md" style={{ top: `${top}%` }}
          initial={{ x: i % 2 ? "60%" : "-30%" }} animate={{ x: i % 2 ? "-30%" : "60%" }} transition={{ duration: 9 + i * 2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }} />
      ))}
    </div>
  );
  return null;
}

export default function CatStage() {
  const { look, mood } = useMood();
  const [hearts, setHearts] = useState([]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 14 });
  const dx = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), { stiffness: 90, damping: 16 });

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const pet = () => {
    const kind = meowAndPurr();
    const id = Date.now();
    setHearts((h) => [...h.slice(-6), { id, x: -40 + Math.random() * 80, word: WORDS[kind], font: FONTS[Math.floor(Math.random() * FONTS.length)] }]);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 1400);
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] select-none" style={{ perspective: 1000 }}
      onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <div className="absolute inset-[8%] rounded-full bg-[var(--spot)] transition-colors duration-700" />
      <div className="absolute inset-[8%]"><Weatherfx mood={mood} /></div>
      <motion.button data-testid="caramel-hero-avatar" onClick={pet} aria-label="Pet Caramel"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="absolute inset-[6%] cursor-pointer">
        <AnimatePresence initial={false}>
          <motion.img key={look.cat} src={look.cat} alt={`Caramel the grey tabby wearing ${look.outfit}`}
            initial={{ opacity: 0, scale: 0.8, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.85, rotate: 6 }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
            className="absolute inset-0 m-auto h-[88%] w-[88%] object-contain drop-shadow-[0_18px_24px_rgba(23,19,14,0.18)]" draggable={false} />
        </AnimatePresence>
      </motion.button>
      <motion.div data-testid="drink-hero-mug" style={{ x: dx }} className="absolute -right-2 bottom-[2%] h-[36%] w-[36%] md:-right-6">
        <AnimatePresence initial={false}>
          <motion.img key={look.drink} src={look.drink} alt={look.drinkName}
            initial={{ opacity: 0, y: 40, rotate: 12 }} animate={{ opacity: 1, y: 0, rotate: 6 }} exit={{ opacity: 0, y: -30, rotate: -10 }}
            transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.08 }}
            className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(23,19,14,0.18)]" draggable={false} />
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span key={h.id} data-testid="meow-pop" className="pointer-events-none absolute left-1/2 top-[30%] z-20 flex items-center gap-2 whitespace-nowrap text-[var(--pink-ink)]"
            initial={{ opacity: 1, y: 0, x: h.x, scale: 0.6, rotate: h.x / 6 }} animate={{ opacity: 0, y: -140, scale: 1.3 }} transition={{ duration: 1.3 }}>
            <span className="text-3xl">♥</span><span className={h.font}>{h.word}</span>
          </motion.span>
        ))}
      </AnimatePresence>
      <motion.span data-testid="tap-me-hint" aria-hidden="true" animate={{ y: [0, -8, 0], rotate: [-8, -4, -8] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-0 top-[4%] z-20 rounded-full border-2 border-[#17130E] bg-white px-4 py-1 font-cute text-3xl leading-tight text-[#17130E] shadow-[4px_4px_0_#17130E] md:text-4xl">
        Tap me! <span className="text-[var(--pink-ink)]">♡</span>
      </motion.span>
    </div>
  );
}
