import { Copy, Github, Linkedin, Mail } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/content";
import { Rise } from "./Reveal";

const LINKS = [
  ["Email", `mailto:${PROFILE.email}`, Mail, "social-email"],
  ["LinkedIn", PROFILE.linkedin, Linkedin, "social-linkedin"],
  ["GitHub", PROFILE.github, Github, "social-github"],
];

export default function Footer() {
  const copy = () => { navigator.clipboard?.writeText(PROFILE.email); toast("Email copied — talk soon!"); };
  return (
    <footer id="contact" data-testid="contact-footer" className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 md:px-10">
      <div className="flex items-baseline justify-between border-b hair pb-5"><span className="label">Say hi</span><span className="label">Usually replies with a cat gif</span></div>
      <Rise>
        <button onClick={copy} data-testid="email-copy-button" className="group mt-10 flex w-full items-center justify-between gap-4 text-left">
          <span>
            <span className="block font-display text-[clamp(2rem,7.5vw,7rem)] font-extrabold uppercase leading-none tracking-tight transition-colors group-hover:text-[var(--pink-ink)]">Coffee chat<span className="text-[var(--pink)]">?</span></span>
            <span data-testid="footer-email-text" className="mt-4 block font-mono text-xs tracking-[0.08em] text-[var(--muted)] md:text-sm">{PROFILE.email}</span>
          </span>
          <Copy className="shrink-0 transition-transform group-hover:rotate-12" />
        </button>
      </Rise>
      <div className="mt-12 flex flex-wrap gap-3">
        {LINKS.map(([l, href, Icon, id]) => (
          <a key={l} href={href} target={l === "Email" ? undefined : "_blank"} rel="noreferrer" data-testid={id}
            className="flex items-center gap-2 rounded-full border hair px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]">
            <Icon size={14} /> {l}
          </a>
        ))}
      </div>
      <div className="mt-16 flex flex-wrap justify-between gap-3 border-t hair pt-6">
        <span className="label">© 2026 Mithi Pandey</span>
        <span className="label">Made with chai, coffee & cat hair</span>
      </div>
    </footer>
  );
}
