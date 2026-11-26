import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROGRAMS, type Program } from "../data";
import { sceneCommon, useMM, navigateTo } from "../lib/motion";
import Split from "./Split";

/** Lets the enquiry form pre-select a programme. */
export const PROGRAM_EVENT = "eq:program";
const choose = (p: Program) => {
  window.dispatchEvent(new CustomEvent(PROGRAM_EVENT, { detail: `${p.title[0]} ${p.title[1]}` }));
  navigateTo("#contact");
};

function ArrowSwap({ className = "" }: { className?: string }) {
  const b = "absolute inset-0 m-auto transition-transform duration-500 ease-premium";
  return (
    <span className={`relative block h-6 w-6 overflow-hidden ${className}`} aria-hidden="true">
      <ArrowUpRight className={`${b} group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full`} strokeWidth={1.6} />
      <ArrowUpRight className={`${b} -translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0`} strokeWidth={1.6} />
    </span>
  );
}

function DesktopRow({ p }: { p: Program }) {
  return (
    <a
      href="#contact"
      onClick={(e) => {
        e.preventDefault();
        choose(p);
      }}
      data-reveal
      aria-label={`${p.title.join(" ")} — enquire about this program`}
      className="group relative block h-[25vh] min-h-[190px] overflow-hidden border-b border-ink/15"
    >
      {/* background change */}
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-700 ease-premium group-hover:scale-y-100 group-focus-visible:scale-y-100" />
      {/* image reveal */}
      <span className="absolute inset-y-0 right-0 w-[38%] overflow-hidden [clip-path:inset(0_0_0_100%)] transition-[clip-path] duration-[900ms] ease-premium group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]">
        <img
          src={p.img}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-[1.25] object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-100 group-focus-visible:scale-100"
        />
        <span className="absolute inset-0 bg-gradient-to-r from-navy via-navy/30 to-transparent" />
      </span>

      <span className="relative z-10 grid h-full grid-cols-12 items-center px-14">
        <span className="col-span-1 font-num text-sm font-bold text-teal-deep transition-colors duration-500 group-hover:text-teal">
          {p.no}
        </span>
        <span className="col-span-7 block transition-transform duration-700 ease-premium group-hover:translate-x-5 group-focus-visible:translate-x-5">
          <span className="block font-num text-[11px] font-bold uppercase tracking-[0.22em] text-ink/55 transition-colors duration-500 group-hover:text-ivory/60">
            {p.tag}
          </span>
          <span className="mt-2 block font-display text-[clamp(2.4rem,4.2vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink transition-colors duration-500 group-hover:text-ivory">
            {p.title[0]}{" "}
            <span className="inline-grid">
              <span className="col-start-1 row-start-1 transition-opacity duration-500 group-hover:opacity-0">{p.title[1]}</span>
              <span className="col-start-1 row-start-1 font-serif font-normal italic tracking-[-0.02em] text-teal opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {p.title[1]}
              </span>
            </span>
          </span>
          <span className="mt-3 block max-w-md text-[15px] leading-relaxed text-ink/65 transition-colors duration-500 group-hover:text-ivory/75">
            {p.desc}
          </span>
        </span>
        <span className="col-span-4 flex justify-end">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/25 text-ink transition-[background-color,border-color,color] duration-500 group-hover:border-teal group-hover:bg-teal group-hover:text-navy">
            <ArrowSwap />
          </span>
        </span>
      </span>
    </a>
  );
}

function MobilePanels() {
  const scroller = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const raf = useRef(0);
  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = scroller.current;
      const first = el?.firstElementChild as HTMLElement | undefined;
      if (!el || !first) return;
      setIdx(Math.min(PROGRAMS.length - 1, Math.round(el.scrollLeft / (first.offsetWidth + 16))));
    });
  };
  return (
    <div className="lg:hidden">
      <div
        ref={scroller}
        onScroll={onScroll}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8"
        style={{ scrollPaddingInline: "1.25rem", overscrollBehaviorX: "contain" }}
        aria-label="Programs — swipe to explore"
      >
        {PROGRAMS.map((p) => (
          <article key={p.id} className="w-[80%] shrink-0 snap-start sm:w-[55%]">
            <div className="relative aspect-[4/5] overflow-hidden bg-midnight">
              <img src={p.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
              <span className="absolute left-4 top-3 font-num text-5xl font-extrabold leading-none text-ivory/90">{p.no}</span>
              <span className="absolute bottom-4 left-4 right-4 font-num text-[10.5px] font-bold uppercase tracking-[0.2em] text-ivory/80">{p.tag}</span>
            </div>
            <h3 className="mt-4 font-display text-[1.7rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              {p.title[0]} <span className="font-serif font-normal italic text-teal-deep">{p.title[1]}</span>
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{p.desc}</p>
            <button
              type="button"
              onClick={() => choose(p)}
              className="mt-4 inline-flex h-11 items-center gap-2 border-b border-ink font-display text-[14px] font-semibold text-ink active:text-teal-deep"
            >
              Enquire <ArrowUpRight size={18} strokeWidth={1.8} />
            </button>
          </article>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2" aria-hidden="true">
        {PROGRAMS.map((p, i) => (
          <span key={p.id} className="h-[3px] flex-1 overflow-hidden bg-ink/15">
            <span
              className="block h-full w-full origin-left bg-teal-deep transition-transform duration-500 ease-premium"
              style={{ transform: `scaleX(${i <= idx ? 1 : 0})` }}
            />
          </span>
        ))}
        <span className="ml-2 font-num text-xs font-bold text-ink/60">
          0{idx + 1}/0{PROGRAMS.length}
        </span>
      </div>
    </div>
  );
}

export default function Programs() {
  const ref = useMM<HTMLElement>((c, el) => {
    if (c.reduce) return;
    sceneCommon(el, c);
  });
  return (
    <section id="programs" ref={ref} className="relative overflow-hidden bg-ivory pb-24 pt-8 lg:pb-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end lg:pb-16">
          <div>
            <p data-reveal className="font-num text-[11px] font-bold uppercase tracking-[0.3em] text-teal-deep">
              (02) &nbsp;Programs
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,9.5vw,6.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-ink">
              <span data-words className="block">
                <Split text="Choose your" />
              </span>
              <span data-words className="block font-serif font-normal normal-case italic tracking-[-0.03em] text-teal-deep">
                <Split text="way forward." />
              </span>
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-[15px] leading-relaxed text-ink/70">
            Thoughtfully structured learning for every stage.{" "}
            <span className="text-ink/50">Sample programs shown — the final course list will be confirmed with you on enquiry.</span>
          </p>
        </div>

        <div className="hidden border-t border-ink/15 lg:block">
          {PROGRAMS.map((p) => (
            <DesktopRow key={p.id} p={p} />
          ))}
        </div>
        <MobilePanels />
      </div>
    </section>
  );
}
