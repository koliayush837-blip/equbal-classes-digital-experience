import { useEffect, useRef, useState } from "react";
import "lenis/dist/lenis.css";
import { ScrollTrigger, initLenis, lockScroll, prefersReducedMotion, registerCurtain } from "./lib/motion";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About, { Marquee } from "./components/About";
import Programs from "./components/Programs";
import Journey from "./components/Journey";
import Gallery from "./components/Gallery";
import Trust from "./components/Trust";
import Enquiry from "./components/Enquiry";
import Footer, { WhatsAppFab } from "./components/Footer";

const SEEN_KEY = "equbal-intro-seen";

export default function App() {
  const [showLoader] = useState(() => {
    if (prefersReducedMotion()) return false;
    try {
      return !sessionStorage.getItem(SEEN_KEY);
    } catch {
      return true;
    }
  });
  const [loaderMounted, setLoaderMounted] = useState(showLoader);
  const [ready, setReady] = useState(!showLoader);
  const curtainRef = useRef<HTMLDivElement>(null);

  // One scroll engine: Lenis driven by GSAP's ticker.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const destroy = initLenis();
    registerCurtain(curtainRef.current);
    if (showLoader) lockScroll(true);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      registerCurtain(null);
      if (showLoader) lockScroll(false);
      destroy();
    };
  }, [showLoader]);

  const onReady = () => {
    setReady(true);
    lockScroll(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      {loaderMounted && <Loader onReady={onReady} onDone={() => setLoaderMounted(false)} />}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] hidden bg-navy"
      >
        <div className="absolute left-1/2 top-1/2 h-px w-24 -translate-x-1/2 bg-teal" />
      </div>

      <Header ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Programs />
        <Journey />
        <Gallery />
        <Trust />
        <Enquiry />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
