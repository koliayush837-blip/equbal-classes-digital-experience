import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Split from "./Split";

/** Minimal branded intro: EQUBAL CLASSES rises through masks, then the curtain lifts. */
export default function Loader({ onReady, onDone }: { onReady: () => void; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: onDone })
        .fromTo(".ld-line", { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: "power2.inOut" }, 0)
        .from(".ld-word .split-inner", { yPercent: 115, duration: 0.8, stagger: 0.035, ease: "expo.out" }, 0.05)
        .from(".ld-sub", { autoAlpha: 0, y: 10, duration: 0.5, ease: "power2.out" }, 0.55)
        .to(".ld-text", { autoAlpha: 0, y: -14, duration: 0.35, ease: "power2.in" }, 1.2)
        .add(onReady, 1.3)
        .to(ref.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "power4.inOut" }, 1.3);
    }, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading Equbal Classes"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy text-ivory"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="ld-text flex flex-col items-center px-6 text-center">
        <div className="font-display text-[clamp(2rem,9vw,4.5rem)] font-bold leading-none tracking-[-0.02em]">
          <Split text="EQUBAL" chars className="ld-word block" />
          <Split text="CLASSES" chars className="ld-word block font-serif font-normal italic text-teal" />
        </div>
        <p className="ld-sub mt-6 font-num text-[11px] font-bold uppercase tracking-[0.35em] text-ivory/60">
          Learn. Grow. Become.
        </p>
        <div className="ld-line mt-6 h-px w-40 origin-left bg-teal" />
      </div>
    </div>
  );
}
