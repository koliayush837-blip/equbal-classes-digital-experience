import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { BUSINESS, NAV, waLink } from "../data";
import { gsap, navigateTo, useMM } from "../lib/motion";
import Split from "./Split";

export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink("Hello Equbal Classes, I'd like to enquire about admission.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center bg-teal text-navy shadow-[0_14px_30px_-10px_rgba(16,31,53,0.55)] lg:hidden"
        >
          <MessageCircle size={26} strokeWidth={1.7} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export default function Footer() {
  const ref = useMM<HTMLElement>((c, el) => {
    if (c.reduce) return;
    gsap.from(el.querySelectorAll(".f-word .split-inner"), {
      yPercent: 110,
      duration: 1.3,
      ease: "expo.out",
      stagger: 0.04,
      scrollTrigger: { trigger: el.querySelector(".f-word"), start: "top 95%", once: true },
    });
  });
  return (
    <footer ref={ref} className="relative overflow-hidden bg-navy text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-16 sm:px-8 lg:px-14 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="font-serif text-3xl italic leading-tight text-ivory/90 lg:col-span-5 lg:text-4xl">
            Learn. <span className="text-teal">Grow.</span> <span className="text-gold">Become.</span>
          </p>
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`#${n.id}`);
                    }}
                    className="font-display text-[15px] font-medium text-ivory/70 transition-colors hover:text-teal"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 text-[15px] lg:col-span-3">
            <p className="font-num text-[11px] font-bold uppercase tracking-[0.25em] text-ivory/45">Contact</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="block font-num text-lg font-extrabold hover:text-teal">
              {BUSINESS.whatsappDisplay}
            </a>
            <p className="text-ivory/65">{BUSINESS.place}</p>
          </div>
        </div>

        <div className="f-word mt-16 overflow-hidden lg:mt-24" aria-hidden="true">
          <Split
            text="EQUBAL CLASSES"
            className="block font-display text-[clamp(3rem,16.5vw,17rem)] font-bold leading-[0.88] tracking-[-0.055em] text-ivory/[0.96] lg:whitespace-nowrap lg:text-[11.6vw]"
          />
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ivory/15 pt-6 font-num text-[11px] font-bold uppercase tracking-[0.18em] text-ivory/45 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Equbal Classes</span>
          <span>{BUSINESS.place}</span>
        </div>
      </div>
    </footer>
  );
}
