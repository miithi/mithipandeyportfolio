import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, ImagePlus } from "lucide-react";
import { PHOTOS, PROFILE } from "@/data/content";

function Card({ p, depth, onSwipe }) {
  const top = depth === 0;
  return (
    <motion.div drag={top ? "x" : false} dragSnapToOrigin onDragEnd={(_, i) => Math.abs(i.offset.x) > 90 && onSwipe()}
      animate={{ scale: 1 - depth * 0.05, y: depth * 14, rotate: [-4, 3, -2, 5][depth % 4] }}
      whileDrag={{ scale: 1.03, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ zIndex: 10 - depth }} data-testid={top ? "photo-stack-top" : undefined}
      className={`absolute inset-0 rounded-2xl bg-white p-3 pb-12 shadow-[0_20px_40px_-20px_rgba(23,19,14,0.4)] ${top ? "cursor-grab active:cursor-grabbing" : ""}`}>
      {p.src ? (
        <img src={p.src} alt={p.caption} draggable={false} className="h-full w-full rounded-lg object-cover" />
      ) : (
        <div className="grid h-full w-full place-items-center rounded-lg" style={{ background: p.tint }}>
          <ImagePlus className="text-[#17130E]/60" size={36} />
        </div>
      )}
      <p className="absolute inset-x-0 bottom-3 text-center font-cute text-xl text-[#17130E]">{p.caption}</p>
    </motion.div>
  );
}

export default function PhotoStack() {
  const [order, setOrder] = useState(PHOTOS.map((_, i) => i));
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);
  return (
    <div className="grid items-center gap-12 md:grid-cols-2">
      <div data-testid="photo-stack-container" className="relative mx-auto aspect-[4/5] w-full max-w-[340px]">
        {order.slice().reverse().map((idx) => (
          <Card key={idx} p={PHOTOS[idx]} depth={order.indexOf(idx)} onSwipe={next} />
        ))}
      </div>
      <div>
        <p className="font-cute text-2xl text-[var(--pink-ink)]">swipe the stack →</p>
        <h3 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">I also make little things for the internet.</h3>
        <p className="mt-4 max-w-md text-[var(--muted)]">Books, cafés, Caramel cameos — it all ends up on my Instagram.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer" data-testid="instagram-profile-button"
            className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[var(--bg)] transition-transform hover:-translate-y-0.5">
            <Instagram size={15} /> @{PROFILE.instagram}
          </a>
          <button onClick={next} data-testid="photo-stack-next" className="rounded-full border hair px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:bg-[var(--pink-soft)]">Next photo</button>
        </div>
      </div>
    </div>
  );
}
