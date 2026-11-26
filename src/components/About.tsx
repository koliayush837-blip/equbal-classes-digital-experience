import { IMG } from "../data";
import { gsap, sceneCommon, useMM } from "../lib/motion";
import Split from "./Split";

const STATEMENT =
  "Equbal Classes is a focused learning space in Kharadi, Pune, where curiosity meets knowledge and every lesson creates an opportunity to grow.";

const PRINCIPLES = [
  { no: "01", title: "A calm, focused space", text: "An environment designed for attention, not distraction." },
  { no: "02", title: "Clarity before speed", text: "Ideas are explained until they make sense, then practised." },
  { no: "03", title: "Steady, visible progress", text: "Regular practice and feedback keep every learner moving forward." },
];

export function Marquee() {
  const items = ["Learn", "Grow", "Become"];
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {Array.from({ length: 4 }).flatMap((_, r) =>
        items.map((t, i) => (
          <span key={`${r}-${i}`} className="flex items-center">
            <span
              className={`px-6 font-display text-[clamp(2rem,6vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.03em] ${
                i === 1 ? "font-serif font-normal italic text-teal" : "text-ivory"
              }`}
            >
              {t}.
            </span>
            <span className="h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))
      )}
    </div>
  );
  return (
    <div className="overflow-hidden bg-navy py-6 lg:py-8" role="presentation">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}

export default function About() {
  const ref = useMM<HTMLElement>((c, el) => {
    if (c.reduce) return;
    sceneCommon(el, c);
    const q = gsap.utils.selector(el);

    // BEYOND — rises through a mask, then fills from outline to solid as you scroll.
    gsap.from(q(".beyond-rise"), {
      yPercent: 105,
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: { trigger: q(".beyond")[0], start: "top 92%", once: true },
    });
    gsap.fromTo(
      q(".beyond-fill"),
      { clipPath: "inset(0% 100% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: q(".beyond")[0], start: "top 80%", end: "bottom 30%", scrub: true },
      }
    );
    gsap.fromTo(
      q(".beyond-drift"),
      { xPercent: c.isDesktop ? -3 : -2 },
      { xPercent: c.isDesktop ? 3 : 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
    );

    // Statement — words light up in sequence while scrolling.
    gsap.fromTo(
      q(".aw"),
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.12,
        scrollTrigger: { trigger: q(".statement")[0], start: "top 82%", end: "bottom 58%", scrub: true },
      }
    );
  });

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-ivory pb-24 pt-20 lg:pb-40 lg:pt-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <p data-reveal className="font-num text-[11px] font-bold uppercase tracking-[0.3em] text-teal-deep">
          (01) &nbsp;About Equbal Classes
        </p>

        <h2 className="mt-8 lg:mt-12" aria-label="Learn beyond limits">
          <span className="block pl-[1vw] font-serif text-[clamp(2rem,7vw,5.5rem)] italic leading-none text-ink" data-words>
            <Split text="Learn" />
          </span>
          <span className="beyond-drift block">
            <span className="beyond block overflow-hidden pb-[0.04em]" aria-hidden="true">
              <span className="beyond-rise relative block font-display text-[clamp(4rem,24vw,22rem)] font-bold uppercase leading-[0.9] tracking-[-0.055em] text-ink lg:text-[clamp(4rem,19vw,22rem)]">
                <span className="block text-outline [-webkit-text-stroke-width:1.2px] sm:[-webkit-text-stroke-width:1.6px] lg:[-webkit-text-stroke-width:2px]">Beyond</span>
                <span className="beyond-fill absolute inset-0 block text-ink">Beyond</span>
              </span>
            </span>
          </span>
          <span className="block pr-[1vw] text-right font-serif text-[clamp(2rem,7vw,5.5rem)] italic leading-none text-teal-deep" data-words>
            <Split text="limits." />
          </span>
        </h2>

        <div className="mt-20 grid gap-14 lg:mt-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div data-img-reveal className="relative aspect-[4/5] overflow-hidden bg-midnight">
              <img
                data-parallax="8"
                src={IMG.room}
                alt="A calm classroom filled with soft natural light"
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
              />
            </div>
            <p data-reveal className="mt-4 flex items-center gap-3 font-num text-[11px] font-bold uppercase tracking-[0.22em] text-ink/60">
              <span className="h-px w-8 bg-ink/30" /> The learning space
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <p className="statement font-display text-[clamp(1.55rem,5.6vw,2.1rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink lg:text-[clamp(1.9rem,2.9vw,3rem)]">
              {STATEMENT.split(" ").map((w, i) => (
                <span key={i} className="aw inline-block pr-[0.26em]">
                  {w}
                </span>
              ))}
            </p>

            <ul className="mt-14 border-t border-ink/15 lg:mt-20">
              {PRINCIPLES.map((p) => (
                <li key={p.no} data-reveal className="grid grid-cols-[3rem_1fr] gap-x-2 border-b border-ink/15 py-6 sm:grid-cols-[4rem_1fr_1.1fr] sm:items-baseline">
                  <span className="font-num text-sm font-bold text-teal-deep">{p.no}</span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">{p.title}</h3>
                  <p className="col-start-2 mt-1.5 text-[15px] leading-relaxed text-ink/70 sm:col-start-3 sm:mt-0">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
