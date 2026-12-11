import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { MoodProvider } from "@/lib/mood";
import { Toaster } from "@/components/ui/sonner";
import Nav from "@/components/site/Nav";
import Snow from "@/components/site/Snow";
import Footer from "@/components/site/Footer";
import Home from "@/pages/Home";
import OnTheSide from "@/pages/OnTheSide";
import Work from "@/pages/Work";
import ExperiencePage from "@/pages/ExperiencePage";

function SmoothScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <MoodProvider>
      <BrowserRouter>
        <SmoothScroll />
        <div className="grain min-h-screen overflow-x-clip">
          <Snow />
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/on-the-side" element={<OnTheSide />} />
          </Routes>
          <Footer />
        </div>
        <Toaster position="bottom-center" />
      </BrowserRouter>
    </MoodProvider>
  );
}

export default App;
