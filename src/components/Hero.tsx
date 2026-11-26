import { IMG, BUSINESS, waLink } from "../data";
import { gsap, useMM } from "../lib/motion";
import Button from "./Button";
import Split from "./Split";
import { Star } from "lucide-react";

const LABEL = "EQUBAL CLASSES / KHARADI / PUNE";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useMM<HTMLElement>(
    ({ isDesktop, reduce }, el) => {
      if (reduce) return;
      const q = gsap.utils.selector(el);

      // Before the loader lifts: park every element in its pre-reveal state.
      if (!ready) {
        gsap.set(q(".hero-bg"), { clipPath: "inset(0% 0% 100% 0%)" });
        gsap.set(q(".h-word, .h-char, .h-label"), { yPercent: 118 });
        gsap.set(q(".hero-img-wrap, .hero-img2-wrap"), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(q(".hero-img"), { scale: 1.3 });
        gsap.set(q(".h-fade, .hero-frame, .hero-decor"), { autoAlpha: 0 });
        gsap.set(q(".h-line"), { scaleY: 0, scaleX: 0 });
        return;
      }

      const k = isDesktop ? 1 : 0.85;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      // 0.0 – 0.5 · background mask
      tl.fromTo(q(".hero-bg"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6 * k, ease: "power4.inOut" }, 0);
      // 0.5 – 1.2 · staggered headline
      tl.fromTo(q(".h-label"), { yPercent: 118 }, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0.45);
      tl.fromTo(q(".h-word"), { yPercent: 118 }, { yPercent: 0, duration: 1.1, stagger: 0.13 }, 0.5);
      tl.fromTo(q(".h-char"), { yPercent: 118 }, { yPercent: 0, duration: 1.1, stagger: 0.06, ease: "back.out(1.5)" }, 0.68);
      // 1.2 – 1.8 · cinematic image reveal
      tl.fromTo(q(".hero-img-wrap"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95 * k, ease: "power4.inOut" }, 1.1);
      tl.fromTo(q(".hero-img"), { scale: 1.3 }, { scale: 1.04, duration: 2.0, ease: "power2.out" }, 1.1);
      tl.fromTo(q(".hero-img2-wrap"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut" }, 1.5);
      tl.fromTo(q(".hero-frame"), { autoAlpha: 0, x: -14, y: -14 }, { autoAlpha: 1, x: 0, y: 0, duration: 1 }, 1.55);
      tl.fromTo(q(".hero-decor"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 1.75);
      // 1.8 – 2.2 · supporting copy and CTAs
      tl.fromTo(q(".h-fade"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, 1.8);
      tl.fromTo(q(".h-line"), { scaleY: 0, scaleX: 0 }, { scaleY: 1, scaleX: 1, duration: 1.2, ease: "power3.inOut" }, 1.8);

      const cleanups: Array<() => void> = [];
      if (isDesktop) {
        // 2.2 – 3.0 · depth: scroll parallax + pointer parallax
        gsap.to(q(".hero-img"), {
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
        const layers = [
          { sel: ".hero-img2-wrap", d: 26 },
          { sel: ".hero-frame", d: -14 },
          { sel: ".hero-decor", d: 18 },
        ].map((l) => {
          const t = q(l.sel)[0] as HTMLElement | undefined;
          return t
            ? { d: l.d, x: gsap.quickTo(t, "x", { duration: 1.2, ease: "power3.out" }), y: gsap.quickTo(t, "y", { duration: 1.2, ease: "power3.out" }) }
            : null;
        });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => l && (l.x(nx * l.d), l.y(ny * l.d)));
        };
        const delay = window.setTimeout(() => el.addEventListener("pointermove", onMove), 2200);
        cleanups.push(() => {
          window.clearTimeout(delay);
          el.removeEventListener("pointermove", onMove);
        });
      }
      return () => {
        tl.kill();
        cleanups.forEach((c) => c());
      };
    },
    [ready]
  );

  const lineMask = "block overflow-hidden pb-[0.06em] -mb-[0.06em]";

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate overflow-hidden bg-navy lg:h-[100svh] lg:min-h-[700px]"
    >
      <div className="hero-bg absolute inset-0 -z-10 bg-ivory" />
      {/* faint editorial grid lines (desktop) */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <div className="absolute inset-y-0 left-[58%] w-px bg-ink/[0.06]" />
      </div>

      {/* animated vertical label (desktop) */}
      <div className="absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex xl:left-6">
        <span className="vertical-text rotate-180 overflow-hidden font-num text-[11px] font-bold uppercase tracking-[0.34em] text-ink/70">
          <span className="h-label inline-block">{LABEL}</span>
        </span>
        <span className="h-line block h-16 w-px origin-top bg-ink/30" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col px-5 pb-8 pt-[88px] sm:px-8 md:pt-[104px] lg:block lg:min-h-0 lg:h-full lg:px-14 lg:pb-0 lg:pt-0">
        <div className="flex flex-col lg:h-full lg:w-[57%] lg:justify-center lg:pt-16">
          {/* mobile label */}
          <p className="mb-3 overflow-hidden font-num text-[10.5px] font-bold uppercase tracking-[0.26em] text-ink/70 sm:text-[11px] lg:hidden">
            <span className="h-label block">{LABEL}</span>
          </p>
          <p className="mb-5 hidden overflow-hidden font-num text-[12px] font-bold uppercase tracking-[0.3em] text-teal-deep lg:block">
            <span className="h-label block">An institution for focused learning</span>
          </p>

          <h1 className="font-display text-[clamp(3.5rem,20.4vw,6.2rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] text-ink md:text-[clamp(5rem,14vw,8.5rem)] lg:text-[clamp(5rem,10.4vw,11rem)]">
            <span className={lineMask}>
              <span className="h-word block">
                Learn<span className="text-teal">.</span>
              </span>
            </span>
            <span className={`${lineMask} pl-[11vw] md:pl-[10vw] lg:pl-[7vw]`}>
              <Split
                text="GROW."
                chars
                className="block font-serif font-medium italic tracking-[-0.025em] text-teal-deep"
                innerClassName="h-char"
              />
            </span>
            <span className={`${lineMask} lg:pl-[2vw]`}>
              <span className="h-word block">
                Become<span className="text-teal">.</span>
              </span>
            </span>
          </h1>

          {/* Mobile / tablet image — bleeds to the right edge */}
          <HeroVisual className="relative -mr-5 mt-5 aspect-[6/5] sm:-mr-8 md:aspect-[16/9] lg:hidden" mobile />

          <p className="h-fade mt-5 max-w-[34ch] text-[15px] leading-[1.6] text-ink/75 md:max-w-md md:text-lg lg:mt-9 lg:text-[1.1rem]">
            A focused learning environment where curiosity meets knowledge and every lesson creates an opportunity to grow.
          </p>

          <div className="h-fade mt-6 flex items-center gap-3 lg:mt-9 lg:gap-4">
            <Button href="#programs" className="flex-1 sm:flex-none lg:px-9">
              Explore Learning
            </Button>
            <Button
              href={waLink("Hello Equbal Classes, I'd like to talk about admission.")}
              external
              variant="ghost"
              arrow={false}
              className="!px-4 sm:!px-8"
            >
              Talk to Us
            </Button>
          </div>
        </div>

        {/* Desktop composition */}
        <HeroVisual className="absolute bottom-12 right-14 top-[104px] hidden w-[37vw] max-w-[640px] lg:block" />
      </div>
    </section>
  );
}

function HeroVisual({ className, mobile }: { className: string; mobile?: boolean }) {
  return (
    <div className={className}>
      {!mobile && <div className="hero-frame absolute inset-0 translate-x-5 translate-y-5 border border-teal" />}
      <div className="hero-img-wrap absolute inset-0 overflow-hidden bg-midnight">
        <img
          src={IMG.hero}
          alt="Students studying quietly in a bright classroom"
          fetchPriority="high"
          decoding="async"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="hero-img absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-[50%_42%] will-change-transform"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/70 to-transparent" />
      </div>

      {!mobile && (
        <>
          {/* layered secondary image */}
          <div className="hero-img2-wrap absolute -left-24 bottom-20 z-10 aspect-[4/5] w-[11.5vw] max-w-[190px] overflow-hidden border-[6px] border-ivory bg-midnight xl:-left-28">
            <img src={IMG.notes} alt="A student's hand writing notes" loading="eager" decoding="async" className="h-full w-full object-cover" />
          </div>
          {/* editorial decorative type */}
          <div className="hero-decor pointer-events-none absolute bottom-4 right-6 z-10 text-right font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] italic leading-[0.95] text-ivory">
            The art
            <br />
            <span className="text-gold">of learning</span>
          </div>
          {/* verified rating chip */}
          <div className="hero-decor absolute right-0 top-8 z-10 flex items-center gap-3 bg-ivory py-3 pl-4 pr-5 shadow-[0_18px_40px_-20px_rgba(16,31,53,0.5)]">
            <Star size={18} className="fill-gold text-gold" />
            <div className="leading-tight">
              <p className="font-num text-lg font-extrabold text-ink">{BUSINESS.rating}/5</p>
              <p className="font-num text-[11px] font-bold uppercase tracking-[0.14em] text-ink/60">
                {BUSINESS.reviews} Google reviews
              </p>
            </div>
          </div>
        </>
      )}
      {mobile && (
        <p className="absolute bottom-3 left-4 z-10 font-serif text-[1.35rem] italic leading-none text-ivory">
          The art of <span className="text-gold">learning</span>
        </p>
      )}
    </div>
  );
}
