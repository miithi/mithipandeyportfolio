import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE, PROJECTS } from "@/data/content";
import { Rise } from "./Reveal";

const roles = EXPERIENCE.reduce((n, c) => n + c.roles.length, 0);
const PAGES = [
  { to: "/work", id: "work", title: "Projects", note: `${PROJECTS.length} things I built` },
  { to: "/experience", id: "experience", title: "Experience", note: `${roles} roles, research + industry` },
];

export default function PageLinks() {
  return (
    <section data-testid="page-links" className="mx-auto grid max-w-[1440px] gap-4 px-5 pt-20 md:grid-cols-2 md:px-10">
      {PAGES.map((p, i) => (
        <Rise key={p.id} delay={i * 0.08}>
          <Link to={p.to} data-testid={`home-link-${p.id}`}
            className="group flex items-end justify-between gap-6 rounded-2xl border hair p-6 transition-colors duration-300 hover:bg-[var(--pink-soft)] md:p-10">
            <span>
              <span className="label">{p.note}</span>
              <span className="mt-4 block font-display text-5xl font-extrabold uppercase leading-none tracking-tight md:text-7xl">{p.title}</span>
            </span>
            <ArrowUpRight size={40} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>
        </Rise>
      ))}
    </section>
  );
}
