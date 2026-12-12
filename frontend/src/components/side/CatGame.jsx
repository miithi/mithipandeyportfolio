import { useEffect, useRef, useState } from "react";
import { H, W, draw, newGame, step } from "@/lib/laserGame";
import { SectionHead } from "@/components/site/Reveal";

const RULES = [
  "Move your pointer or finger. That red dot is the laser, and Caramel will chase it.",
  "She has momentum, so she overshoots. Use her to bump each book into the shelf of the same colour.",
  "Wrong shelf costs 3 seconds. Spilling a mug at speed costs 4 and leaves a slippery puddle.",
  "Shelve books quickly in a row for combo points. Clear the floor before the timer runs out.",
];

export default function CatGame() {
  const canvas = useRef(null);
  const game = useRef(null);
  const laser = useRef({ x: W / 2, y: H / 2, on: false });
  const [status, setStatus] = useState("idle");
  const [hud, setHud] = useState({ level: 1, score: 0, time: 0, combo: 0 });
  const [best, setBest] = useState(0);

  useEffect(() => {
    if (status !== "playing") return undefined;
    const ctx = canvas.current.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    let raf, last = performance.now(), tick = 0;
    const loop = (now) => {
      const g = game.current;
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      step(g, laser.current, dt);
      draw(ctx, g, laser.current);
      if ((tick += dt) > 0.1) { tick = 0; setHud({ level: g.level, score: g.score, time: g.time, combo: g.comboT > 0 ? g.combo : 0 }); }
      if (g.status === "over") {
        setHud({ level: g.level, score: g.score, time: 0, combo: 0 });
        setBest((b) => Math.max(b, g.score));
        setStatus("over");
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [status]);

  const start = () => { game.current = newGame(); setStatus("playing"); };
  const aim = (e) => {
    const r = canvas.current.getBoundingClientRect();
    laser.current = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H, on: true };
  };

  return (
    <section data-testid="cat-game-section" className="mt-24">
      <SectionHead left="Laser Librarian" right="A Caramel game" />
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight md:text-6xl">Help Caramel shelve my books<span className="text-[var(--pink)]">.</span></h2>
        <div className="flex gap-6 font-mono text-xs uppercase tracking-[0.14em]">
          <span data-testid="game-level">Level {hud.level}</span>
          <span data-testid="game-time" className={hud.time < 10 && status === "playing" ? "text-red-600" : ""}>Time {Math.ceil(hud.time)}s</span>
          <span data-testid="game-score">Score {hud.score}</span>
          {hud.combo > 1 && <span data-testid="game-combo" className="text-[var(--pink-ink)]">Combo x{hud.combo}</span>}
          <span data-testid="game-best">Best {best}</span>
        </div>
      </div>
      <div className="relative mt-6 overflow-hidden rounded-2xl border-2 border-[var(--ink)]">
        <canvas ref={canvas} width={W * 2} height={H * 2} data-testid="cat-game-canvas"
          onPointerMove={aim} onPointerDown={aim} onPointerLeave={() => { laser.current.on = false; }}
          className="block w-full cursor-none bg-[#F7F1EA]" style={{ aspectRatio: `${W} / ${H}`, touchAction: "none" }} />
        {status !== "playing" && (
          <div data-testid="game-overlay" className="absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-y-auto p-5 text-center" style={{ backgroundColor: "color-mix(in srgb, var(--bg) 94%, transparent)" }}>
            {status === "over" ? (
              <>
                <p className="font-display text-3xl font-extrabold uppercase md:text-5xl">Time's up</p>
                <p data-testid="game-final-score" className="font-mono text-sm uppercase tracking-[0.14em]">Level {hud.level} · Score {hud.score} · Best {best}</p>
              </>
            ) : (
              <ul className="max-w-xl space-y-2 text-left text-sm md:text-base">
                {RULES.map((r) => <li key={r} className="flex gap-2"><span className="text-[var(--pink-ink)]">♥</span>{r}</li>)}
              </ul>
            )}
            <button data-testid="game-start-button" onClick={start}
              className="rounded-full bg-[var(--ink)] px-8 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--bg)] transition-transform duration-200 hover:scale-105">
              {status === "over" ? "Play again" : "Start game"}
            </button>
            <p className="font-cute text-xl text-[var(--pink-ink)]">scores reset when you refresh the page</p>
          </div>
        )}
      </div>
    </section>
  );
}
