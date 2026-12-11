import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Snowflake, BookHeart } from "lucide-react";
import { Logo } from "./Logo";
import { useMood } from "@/lib/mood";
import { PROFILE } from "@/data/content";

const LINKS = [["Projects", "work", "/work"], ["Experience", "experience", "/experience"], ["About", "about", "/#about"]];

function FestiveSwitch() {
  const { festive, setFestive } = useMood();
  return (
    <button
      data-testid="festive-mode-toggle"
      aria-pressed={festive}
      onClick={() => setFestive(!festive)}
      className="group flex items-center gap-2 rounded-full border hair px-2 py-1.5 transition-colors duration-300 hover:border-[var(--pink)]"
    >
      <span className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${festive ? "bg-[#E04848]" : "bg-[var(--surface)]"}`}>
        <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`absolute top-0.5 grid h-4 w-4 place-items-center rounded-full bg-white shadow ${festive ? "right-0.5" : "left-0.5"}`}>
          <Snowflake size={10} className="text-[#E04848]" />
        </motion.span>
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Festive</span>
    </button>
  );
}

function Lights() {
  const { festive } = useMood();
  if (!festive) return null;
  const colors = ["#E04848", "#F3C068", "#6FCF97", "#F8B4C4", "#7FA7C9"];
  return (
    <div className="pointer-events-none absolute inset-x-0 -bottom-3 flex justify-between px-4" aria-hidden="true">
      {Array.from({ length: 28 }).map((_, i) => (
        <span key={i} className="bulb block h-2.5 w-2 rounded-full" style={{ background: colors[i % 5], animationDelay: `${(i % 5) * 0.25}s`, boxShadow: `0 0 10px ${colors[i % 5]}`, transform: `translateY(${i % 2 ? 3 : 0}px)` }} />
      ))}
    </div>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const toTop = () => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));
  return (
    <header data-testid="main-navbar" className="fixed inset-x-0 top-0 z-50 border-b hair bg-[var(--bg)]/80 backdrop-blur-xl" style={{ backgroundColor: "color-mix(in srgb, var(--bg) 82%, transparent)" }}>
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-5 py-3 md:px-10">
        <Link to="/" onClick={toTop} data-testid="nav-logo-home" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-mono text-xs uppercase tracking-[0.16em]">&lt;mithi pandey/&gt;</span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          <Link to="/" onClick={toTop} data-testid="nav-link-home" className="font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:text-[var(--pink-ink)]">Home</Link>
          {LINKS.map(([l, id, to]) => (
            <Link key={id} to={to} data-testid={`nav-link-${id}`} className={`font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:text-[var(--pink-ink)] ${pathname === to ? "text-[var(--pink-ink)]" : ""}`}>{l}</Link>
          ))}
          <Link to="/on-the-side" data-testid="nav-link-on-the-side" className="flex items-center gap-1.5 rounded-full bg-[var(--pink-soft)] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-transform hover:-rotate-2">
            <BookHeart size={14} /> On the side
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/on-the-side" data-testid="nav-mobile-on-the-side" className="grid h-9 w-9 place-items-center rounded-full bg-[var(--pink-soft)] lg:hidden" aria-label="On the side"><BookHeart size={16} /></Link>
          <FestiveSwitch />
          <a href={`mailto:${PROFILE.email}`} data-testid="nav-email" className="hidden font-mono text-xs uppercase tracking-[0.14em] hover:text-[var(--pink-ink)] md:block">Email me</a>
        </div>
      </nav>
      <Lights />
    </header>
  );
}
