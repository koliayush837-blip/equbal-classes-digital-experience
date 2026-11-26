import { MapPin, MessageCircle, Star } from "lucide-react";
import { BUSINESS, IMG, waLink } from "../data";
import { gsap, sceneCommon, useMM } from "../lib/motion";
import Split from "./Split";

export default function Trust() {
  const ref = useMM<HTMLElement>((c, el) => {
    const q = gsap.utils.selector(el);
    const num = q(".rating-num")[0] as HTMLElement;
    if (c.reduce) return;
    sceneCommon(el, c);

    // Headline: restrained character rise
    gsap.from(q(".trust-h .split-inner"), {
      yPercent: 115,
      duration: 1.2,
      ease: "expo.out",
      stagger: c.isDesktop ? 0.025 : 0.02,
      scrollTrigger: { trigger: q(".trust-h")[0], start: "top 85%", once: true },
    });
    // Rating count-up
    const o = { v: 0 };
    gsap.to(o, {
      v: BUSINESS.rating,
      duration: 1.6,
      ease: "power3.out",
      onUpdate: () => void (num.textContent = o.v.toFixed(1)),
      scrollTrigger: { trigger: num, start: "top 90%", once: true },
    });
    gsap.from(q(".rating-star"), {
      scale: 0,
      rotate: -30,
      stagger: 0.08,
      duration: 0.7,
      ease: "back.out(2)",
      scrollTrigger: { trigger: num, start: "top 90%", once: true },
    });
    if (c.isDesktop) {
      gsap.fromTo(q(".trust-bg"), { yPercent: -6, scale: 1.08 }, { yPercent: 6, scale: 1.0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }
  });

  return (
    <section ref={ref} id="trust" className="relative overflow-hidden bg-navy py-24 text-ivory lg:py-40">
      <img
        src={IMG.room}
        alt=""
        loading="lazy"
        decoding="async"
        className="trust-bg pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.1] grayscale"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy via-transparent to-navy" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <p data-reveal className="font-num text-[11px] font-bold uppercase tracking-[0.3em] text-teal">
          (05) &nbsp;The Equbal space
        </p>
        <h2 className="trust-h mt-8 font-display text-[clamp(2.7rem,11.4vw,7.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em]" aria-label="A space to focus. Learn. And grow.">
          <span className="block"><Split text="A SPACE TO" chars /></span>
          <span className="block"><Split text="FOCUS. LEARN." chars className="text-ivory" /></span>
          <span className="block font-serif font-normal italic tracking-[-0.025em] text-gold"><Split text="AND GROW." chars /></span>
        </h2>

        <div className="mt-16 grid border-t border-ivory/15 lg:mt-28 lg:grid-cols-12">
          {/* Rating */}
          <div className="py-10 lg:col-span-5 lg:border-r lg:border-ivory/15 lg:py-12 lg:pr-12">
            <p className="font-num text-[11px] font-bold uppercase tracking-[0.25em] text-ivory/55">Google rating</p>
            <div className="mt-5 flex items-end gap-3">
              <span className="rating-num font-num text-[clamp(5rem,22vw,8.5rem)] font-extrabold leading-[0.8] tracking-[-0.06em]" aria-label={`${BUSINESS.rating} out of 5`}>
                {BUSINESS.rating.toFixed(1)}
              </span>
              <span className="pb-1 font-num text-2xl font-bold text-ivory/45">/5</span>
            </div>
            <div className="mt-6 flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="rating-star fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-4 text-[15px] text-ivory/70">
              from {BUSINESS.reviews} Google reviews
            </p>
          </div>

          {/* Details */}
          <div className="grid border-t border-ivory/15 py-10 sm:grid-cols-2 lg:border-t-0 lg:col-span-7 lg:py-12 lg:pl-12">
            <div className="pb-8 sm:pb-0 sm:pr-8">
              <p className="flex items-center gap-2 font-num text-[11px] font-bold uppercase tracking-[0.25em] text-ivory/55">
                <MapPin size={14} /> Find us
              </p>
              <p className="mt-5 font-display text-3xl font-semibold tracking-[-0.02em]">{BUSINESS.place}</p>
              <p className="mt-2 text-[15px] text-ivory/65">Visit us for a conversation about your child’s learning.</p>
            </div>
            <div className="border-t border-ivory/15 pt-8 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <p className="flex items-center gap-2 font-num text-[11px] font-bold uppercase tracking-[0.25em] text-ivory/55">
                <MessageCircle size={14} /> WhatsApp
              </p>
              <a
                href={waLink("Hello Equbal Classes, I'd like to know more.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block font-num text-[1.6rem] font-extrabold tracking-[-0.02em] underline decoration-teal decoration-2 underline-offset-8 transition-colors hover:text-teal sm:text-3xl"
              >
                {BUSINESS.whatsappDisplay}
              </a>
              <p className="mt-3 text-[15px] text-ivory/65">Message us any time — we’ll reply as soon as we can.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
