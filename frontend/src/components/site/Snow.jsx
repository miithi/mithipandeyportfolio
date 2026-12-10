import { useMemo } from "react";
import { useMood } from "@/lib/mood";

export default function Snow() {
  const { festive } = useMood();
  const flakes = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    left: Math.random() * 100, size: 8 + Math.random() * 14, dur: 9 + Math.random() * 12,
    delay: -Math.random() * 20, dx: `${-40 + Math.random() * 80}px`, o: 0.4 + Math.random() * 0.6, key: i,
  })), []);
  if (!festive) return null;
  return (
    <div data-testid="snow-layer" aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {flakes.map((f) => (
        <span key={f.key} className="flake" style={{ left: `${f.left}%`, fontSize: f.size, opacity: f.o, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, "--dx": f.dx }}>❄</span>
      ))}
    </div>
  );
}
