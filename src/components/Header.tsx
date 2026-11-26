import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BUSINESS, NAV, waLink } from "../data";
import { lockScroll, navigateTo } from "../lib/motion";
import Button from "./Button";

function Logo({ light }: { light?: boolean }) {
  return (
    <a
      href="#home"
      aria-label="Equbal Classes — home"
      onClick={(e) => {
        e.preventDefault();
        navigateTo("#home");
      }}
      className={`flex items-baseline gap-2 font-display leading-none transition-colors duration-500 ${light ? "text-ivory" : "text-ink"}`}
    >
      <span className="text-[19px] font-bold tracking-[-0.02em]">EQUBAL</span>
      <span className="text-[19px] font-normal tracking-[0.02em] opacity-70">CLASSES</span>
      <span className="h-1.5 w-1.5 self-center rounded-full bg-teal" />
    </a>
  );
}

export default function Header({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    navigateTo(`#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.9 }}
        className={`fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color] duration-500 ${
          scrolled && !open ? "border-b border-ink/10 bg-ivory/90 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-14">
          <Logo light={open} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10" onMouseLeave={() => setHover(null)}>
              {NAV.map((n) => (
                <li key={n.id} className="relative">
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.id);
                    }}
                    onMouseEnter={() => setHover(n.id)}
                    onFocus={() => setHover(n.id)}
                    onBlur={() => setHover(null)}
                    className={`relative block py-2 font-display text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                      (hover ?? active) === n.id ? "text-ink" : "text-ink/55"
                    }`}
                  >
                    {n.label}
                  </a>
                  {(hover ?? active) === n.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-teal"
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href="#contact" variant="dark" className="!h-11 !px-5 !text-[13px] uppercase tracking-[0.1em]">
                Enquire Now
              </Button>
            </div>
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className={`-mr-2 flex h-11 items-center gap-3 px-2 lg:hidden ${open ? "text-ivory" : "text-ink"}`}
            >
              <span className="font-display text-[12px] font-medium uppercase tracking-[0.2em]">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-6">
                <motion.span
                  className="absolute left-0 top-0 block h-[2px] w-full bg-current"
                  animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 block h-[2px] w-full bg-current"
                  animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 text-ivory sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex-1">
              <ul className="flex flex-col">
                {NAV.map((n, i) => (
                  <li key={n.id} className="overflow-hidden border-b border-ivory/10">
                    <motion.a
                      href={`#${n.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(n.id);
                      }}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "105%" }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                      className="flex items-baseline justify-between py-[clamp(0.55rem,1.8vh,1rem)]"
                    >
                      <span className="font-display text-[clamp(1.9rem,8.5vw,2.8rem)] font-semibold leading-tight tracking-[-0.02em]">
                        {n.label}
                      </span>
                      <span className="font-num text-xs font-bold text-teal">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="space-y-4 pt-6"
            >
              <a
                href={waLink("Hello Equbal Classes, I'd like to enquire about admission.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-between bg-teal px-6 font-display text-[15px] font-semibold text-navy active:opacity-90"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle size={20} strokeWidth={1.75} /> Enquire on WhatsApp
                </span>
                <ArrowUpRight size={20} />
              </a>
              <p className="flex justify-between font-num text-[12px] font-bold uppercase tracking-[0.18em] text-ivory/55">
                <span>{BUSINESS.place}</span>
                <span>{BUSINESS.whatsappDisplay}</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
