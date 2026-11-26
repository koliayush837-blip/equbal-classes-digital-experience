/**
 * Unified motion system.
 *  - GSAP + ScrollTrigger  → scroll choreography & timelines
 *  - Lenis                 → the ONE smooth-scroll engine (driven by gsap.ticker)
 *  - Motion (framer)       → local UI interactions only (menu, lightbox, form)
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------- Lenis --------------------------------- */
let lenis: Lenis | null = null;
let locks = 0;

export function initLenis() {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Lock / unlock page scrolling (loader, mobile menu, lightbox). */
export function lockScroll(lock: boolean) {
  locks = Math.max(0, locks + (lock ? 1 : -1));
  const locked = locks > 0;
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}

/* ------------------------- Page transition / routing ----------------------- */
let curtain: HTMLElement | null = null;
let busy = false;
export const registerCurtain = (el: HTMLElement | null) => {
  curtain = el;
};

export function navigateTo(hash: string) {
  const target = hash === "#home" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  const jump = () => {
    if (lenis) lenis.scrollTo(target as number | HTMLElement, { immediate: true, force: true });
    else {
      const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "auto" });
    }
    history.replaceState(null, "", hash === "#home" ? window.location.pathname : hash);
  };
  if (prefersReducedMotion() || !curtain) return jump();
  if (busy) return;
  busy = true;
  gsap
    .timeline({ onComplete: () => void (busy = false) })
    .set(curtain, { display: "block", clipPath: "inset(100% 0% 0% 0%)" })
    .to(curtain, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power4.inOut" })
    .add(jump)
    .to(curtain, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.65, ease: "power4.inOut" }, "+=0.08")
    .set(curtain, { display: "none" });
}

/* ------------------------------ Scoped scenes ------------------------------ */
export type Scene = { isDesktop: boolean; reduce: boolean };

/**
 * Wraps gsap.matchMedia so each section gets separate desktop / mobile motion
 * behaviour, honours prefers-reduced-motion, and cleans up automatically.
 */
export function useMM<T extends HTMLElement>(
  setup: (c: Scene, scope: T) => void | (() => void),
  deps: unknown[] = []
) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);
    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023.98px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop, reduce } = ctx.conditions as { isDesktop: boolean; reduce: boolean };
        return setup({ isDesktop, reduce }, el);
      }
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** Shared reveal vocabulary: [data-reveal], [data-words], [data-img-reveal], [data-parallax]. */
export function sceneCommon(scope: HTMLElement, { isDesktop }: { isDesktop: boolean }) {
  const q = gsap.utils.selector(scope);
  q("[data-reveal]").forEach((el) => {
    const delay = Number((el as HTMLElement).dataset.delay || 0);
    gsap.from(el, {
      y: isDesktop ? 48 : 26,
      autoAlpha: 0,
      duration: 1.1,
      delay,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });
  q("[data-words]").forEach((el) => {
    const targets = el.querySelectorAll(".split-inner");
    if (!targets.length) return;
    gsap.from(targets, {
      yPercent: 115,
      duration: 1.1,
      ease: "expo.out",
      stagger: isDesktop ? 0.05 : 0.035,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
  q("[data-img-reveal]").forEach((el) => {
    const img = el.querySelector("img");
    const st = { trigger: el, start: "top 90%", once: true };
    gsap.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", scrollTrigger: st }
    );
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.7, ease: "power3.out", scrollTrigger: st });
  });
  if (isDesktop) {
    q("[data-parallax]").forEach((el) => {
      const amt = Number((el as HTMLElement).dataset.parallax) || 8;
      gsap.fromTo(
        el,
        { yPercent: -amt },
        {
          yPercent: amt,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  }
}

export { gsap, ScrollTrigger };
