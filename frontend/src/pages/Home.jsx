import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import PageLinks from "@/components/site/PageLinks";
import Education from "@/components/site/Education";
import About from "@/components/site/About";

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      const el = document.querySelector(hash);
      if (el && window.__lenis) window.__lenis.scrollTo(el, { offset: -70 });
      else el?.scrollIntoView();
    }, 150);
    return () => clearTimeout(t);
  }, [hash]);
  return (
    <main>
      <Hero />
      <Marquee />
      <PageLinks />
      <Education />
      <About />
    </main>
  );
}
