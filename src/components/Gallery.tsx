import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { GALLERY } from "../data";
import { lockScroll, sceneCommon, useMM } from "../lib/motion";
import Split from "./Split";

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (i: number) => void }) {
  const [dir, setDir] = useState(1);
  const n = GALLERY.length;
  const go = useCallback(
    (d: number) => {
      setDir(d);
      onChange((index + d + n) % n);
    },
    [index, n, onChange]
  );

  useEffect(() => {
    lockScroll(true);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", key);
    };
  }, [go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -450) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 450) go(-1);
  };
  const g = GALLERY[index];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
      className="fixed inset-0 z-[80] flex flex-col bg-navy text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="font-num text-sm font-bold tracking-widest">
          0{index + 1} <span className="text-ivory/40">/ 0{n}</span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close gallery" className="-mr-2 flex h-11 w-11 items-center justify-center hover:text-teal">
          <X size={26} strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 sm:px-16">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.figure
            key={index}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d * 90, opacity: 0, clipPath: d > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }),
              center: { x: 0, opacity: 1, clipPath: "inset(0 0 0 0)" },
              exit: (d: number) => ({ x: d * -90, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={onDragEnd}
            className="flex max-h-full max-w-full cursor-grab flex-col items-center active:cursor-grabbing"
          >
            <img src={g.src} alt={g.alt} draggable={false} className="max-h-[70svh] w-auto max-w-full select-none object-contain sm:max-h-[74svh]" />
          </motion.figure>
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 hidden h-14 w-14 items-center justify-center border border-ivory/25 hover:border-teal hover:text-teal sm:flex">
          <ArrowLeft size={22} strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 hidden h-14 w-14 items-center justify-center border border-ivory/25 hover:border-teal hover:text-teal sm:flex">
          <ArrowRight size={22} strokeWidth={1.5} />
        </button>
      </div>

      <div className="px-5 py-5 text-center sm:px-8">
        <p className="font-serif text-xl italic text-gold">{g.caption}</p>
        <p className="mt-1 font-num text-[11px] font-bold uppercase tracking-[0.2em] text-ivory/45 sm:hidden">Swipe to browse</p>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useMM<HTMLElement>((c, el) => {
    if (c.reduce) return;
    sceneCommon(el, c);
  });
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden bg-ivory py-24 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p data-reveal className="font-num text-[11px] font-bold uppercase tracking-[0.3em] text-teal-deep">
              (04) &nbsp;Gallery
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,9.5vw,6.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-ink">
              <span data-words className="block"><Split text="A look" /></span>
              <span data-words className="block font-serif font-normal normal-case italic tracking-[-0.03em] text-teal-deep"><Split text="inside." /></span>
            </h2>
          </div>
          <p data-reveal className="max-w-xs text-[13px] leading-relaxed text-ink/55">
            Illustrative classroom imagery — to be replaced with photographs of Equbal Classes.
          </p>
        </div>

        <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-6">
          {GALLERY.map((g, i) => (
            <button
              key={g.caption}
              type="button"
              data-img-reveal
              onClick={() => setOpen(i)}
              aria-label={`Open image: ${g.caption}`}
              className={`group relative block overflow-hidden bg-midnight ${g.cls}`}
            >
              <span className="block h-full w-full transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]">
                <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-ivory sm:bottom-4 sm:left-4 sm:right-4">
                <span className="font-serif text-[15px] italic sm:text-lg">{g.caption}</span>
                <span className="flex h-9 w-9 items-center justify-center border border-ivory/60 transition-[background-color,color,transform] duration-500 group-hover:rotate-90 group-hover:bg-ivory group-hover:text-navy">
                  <Plus size={16} strokeWidth={1.8} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onChange={setOpen} />}</AnimatePresence>
    </section>
  );
}
