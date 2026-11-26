import { STEPS } from "../data";
import { gsap, ScrollTrigger, sceneCommon, useMM } from "../lib/motion";
import Split from "./Split";

const OFF = "inset(100% 0% 0% 0%)";
const ON = "inset(0% 0% 0% 0%)";

export default function Journey() {
  const ref = useMM<HTMLElement>((c, el) => {
    if (c.reduce) return;
    sceneCommon(el, c);
    const q = gsap.utils.selector(el);
    const steps = q(".j-step") as HTMLElement[];

    /** Typography changes emphasis: outline → solid, shift, description brightens. */
    const emphasise = (i: number) => {
      steps.forEach((s, n) => {
        const on = n === i;
        gsap.to(s.querySelector(".j-title"), { color: on ? "#F7F5EF" : "rgba(247,245,239,0)", x: on ? 14 : 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        gsap.to(s.querySelector(".j-text"), { opacity: on ? 1 : 0.35, x: on ? 14 : 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        gsap.to(s.querySelector(".j-dot"), { scale: on ? 1.5 : 1, backgroundColor: n <= i ? "#18A999" : "#172D4A", duration: 0.5, overwrite: "auto" });
        gsap.to(s.querySelector(".j-no"), { color: on ? "#18A999" : "rgba(247,245,239,0.45)", duration: 0.5, overwrite: "auto" });
      });
    };
    steps.forEach((s) => gsap.set(s.querySelector(".j-title"), { color: "rgba(247,245,239,0)" }));
    emphasise(0);

    if (c.isDesktop) {
      // ───── Pinned storytelling ─────
      const frames = q(".j-frame") as HTMLElement[];
      const imgs = q(".j-frame img") as HTMLElement[];
      const nums = q(".j-bignum") as HTMLElement[];
      const caps = q(".j-cap") as HTMLElement[];
      let cur = -1;
      const show = (i: number, instant = false) => {
        frames.forEach((f, n) => {
          gsap.to(f, { clipPath: n <= i ? ON : OFF, duration: instant ? 0 : 1.1, ease: "power4.inOut", overwrite: "auto" });
          gsap.to(imgs[n], { scale: n <= i ? (n === i ? 1 : 1.12) : 1.3, duration: instant ? 0 : 1.6, ease: "power3.out", overwrite: "auto" });
          gsap.to(nums[n], { yPercent: n === i ? 0 : n < i ? -105 : 105, duration: instant ? 0 : 0.9, ease: "expo.out", overwrite: "auto", delay: instant ? 0 : 0.15 });
          gsap.to(caps[n], { autoAlpha: n === i ? 1 : 0, y: n === i ? 0 : 12, duration: instant ? 0 : 0.7, overwrite: "auto", delay: n === i ? 0.3 : 0 });
        });
        emphasise(i);
      };
      gsap.set(nums, { yPercent: 105 });
      gsap.set(caps, { autoAlpha: 0 });
      show(0, true);
      cur = 0;

      const line = q(".j-line")[0];
      ScrollTrigger.create({
        trigger: q(".j-pin")[0],
        start: "top top",
        end: "+=2600",
        pin: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => {
          gsap.set(line, { scaleY: self.progress });
          const i = Math.min(steps.length - 1, Math.round(self.progress * (steps.length - 1)));
          if (i !== cur) {
            cur = i;
            show(i);
          }
        },
      });
    } else {
      // ───── Mobile: vertical animated timeline, no pinning ─────
      gsap.fromTo(
        q(".j-line")[0],
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: q(".j-list")[0], start: "top 65%", end: "bottom 70%", scrub: true } }
      );
      steps.forEach((s, i) => {
        ScrollTrigger.create({
          trigger: s,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => self.isActive && emphasise(i),
        });
      });
    }
  });

  return (
    <section id="approach" ref={ref} className="relative bg-navy text-ivory">
      <div className="j-pin relative overflow-hidden lg:flex lg:h-screen lg:min-h-[680px] lg:items-stretch">
        <div className="relative mx-auto grid w-full max-w-[1600px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-14 lg:px-14 lg:pb-10 lg:pt-[104px]">
          <div className="flex flex-col lg:col-span-6 lg:min-h-0">
            <p data-reveal className="font-num text-[11px] font-bold uppercase tracking-[0.3em] text-teal">
              (03) &nbsp;Learning Approach
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,10.2vw,4.4rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em] lg:text-[clamp(2.4rem,4vw,4.6rem)]">
              <span data-words className="block"><Split text="Every step" /></span>
              <span data-words className="block"><Split text="builds" /></span>
              <span data-words className="block font-serif font-normal italic tracking-[-0.02em] text-gold"><Split text="CONFIDENCE." /></span>
            </h2>

            {/* Steps + connecting line */}
            <div className="j-list relative mt-10 flex flex-1 flex-col pl-9 lg:mt-6 lg:pl-12">
              <span className="absolute bottom-0 left-[7px] top-3 w-px bg-ivory/15 lg:bottom-auto lg:left-[9px] lg:top-3.5 lg:h-[75%]" aria-hidden="true">
                <span className="j-line absolute inset-0 origin-top bg-teal" />
              </span>
              {STEPS.map((s) => (
                <div key={s.no} className="j-step relative flex-1 pb-10 last:pb-0 lg:pb-0">
                  <span className="j-dot absolute -left-9 top-2.5 block h-[15px] w-[15px] rounded-full border-2 border-teal bg-midnight lg:-left-12 lg:top-3 lg:h-[19px] lg:w-[19px]" />
                  <div className="flex items-baseline gap-4">
                    <span className="j-no font-num text-sm font-bold text-ivory/45">{s.no}</span>
                    <h3 className="j-title font-display text-[clamp(2rem,9vw,3rem)] font-bold uppercase leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1.2px_rgba(247,245,239,0.55)] lg:text-[clamp(2rem,3vw,3.4rem)]">
                      {s.title}
                    </h3>
                  </div>
                  <p className="j-text mt-2 pl-[calc(1rem+1.6rem)] text-[15px] text-ivory lg:pl-[calc(1rem+1.9rem)] lg:text-base">{s.text}</p>
                  {/* mobile visual */}
                  <div data-img-reveal className="relative mt-5 aspect-[16/10] overflow-hidden bg-midnight lg:hidden">
                    <img src={s.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop visual stack */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <div className="absolute inset-0 overflow-hidden bg-midnight">
              {STEPS.map((s, i) => (
                <div key={s.no} className="j-frame absolute inset-0 overflow-hidden" style={{ zIndex: i + 1, clipPath: i === 0 ? ON : OFF }}>
                  <img src={s.img} alt={`${s.title} — ${s.text}`} loading="lazy" decoding="async" className="h-full w-full object-cover will-change-transform" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                </div>
              ))}
              <div className="absolute inset-x-8 bottom-6 z-10 flex items-end justify-between">
                <div className="relative h-[8.5vw] max-h-[8.5rem] w-[14vw] overflow-hidden">
                  {STEPS.map((s) => (
                    <span key={s.no} className="j-bignum absolute inset-0 block font-num text-[8vw] font-extrabold leading-[1.05] tracking-[-0.05em] text-ivory">
                      {s.no}
                    </span>
                  ))}
                </div>
                <div className="relative h-6 w-56">
                  {STEPS.map((s) => (
                    <span key={s.no} className="j-cap absolute bottom-0 right-0 font-serif text-xl italic text-gold opacity-0">
                      {s.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
