import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { navigateTo, prefersReducedMotion } from "../lib/motion";

/** Subtle magnetic pull — desktop / fine pointers only. */
export function Magnetic({
  children,
  strength = 0.28,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1, 0.55)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1, 0.55)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [strength]);
  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  );
}

/** Arrow that exits right while a fresh one enters from the left. */
export function AnimatedArrow({ className = "" }: { className?: string }) {
  const base = "absolute inset-0 transition-transform duration-500 ease-premium";
  return (
    <span className={`relative inline-block h-5 w-5 shrink-0 overflow-hidden ${className}`} aria-hidden="true">
      <ArrowRight className={`${base} group-hover:translate-x-full group-focus-visible:translate-x-full`} strokeWidth={1.75} />
      <ArrowRight
        className={`${base} -translate-x-full group-hover:translate-x-0 group-focus-visible:translate-x-0`}
        strokeWidth={1.75}
      />
    </span>
  );
}

const VARIANTS = {
  primary: { base: "bg-teal text-navy", fill: "bg-navy", hover: "group-hover:text-ivory group-focus-visible:text-ivory" },
  dark: { base: "bg-navy text-ivory", fill: "bg-teal", hover: "group-hover:text-navy group-focus-visible:text-navy" },
  ghost: {
    base: "border border-ink/30 text-ink",
    fill: "bg-ink",
    hover: "group-hover:text-ivory group-focus-visible:text-ivory",
  },
  light: {
    base: "border border-ivory/35 text-ivory",
    fill: "bg-ivory",
    hover: "group-hover:text-navy group-focus-visible:text-navy",
  },
} as const;

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: keyof typeof VARIANTS;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  arrow?: boolean;
  magnetic?: boolean;
  disabled?: boolean;
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  external,
  type = "button",
  arrow = true,
  magnetic = true,
  disabled,
}: Props) {
  const v = VARIANTS[variant];
  const cls = `group relative inline-flex h-14 items-center justify-center overflow-hidden whitespace-nowrap px-5 font-display text-[15px] sm:px-7 font-medium tracking-wide select-none ${v.base} ${className}`;
  const inner = (
    <>
      <span className={`absolute inset-0 translate-y-[101%] transition-transform duration-500 ease-premium group-hover:translate-y-0 group-focus-visible:translate-y-0 ${v.fill}`} />
      <span className={`relative z-10 flex items-center gap-3 transition-colors duration-500 ${v.hover}`}>
        {children}
        {arrow && <AnimatedArrow />}
      </span>
    </>
  );
  let el: ReactNode;
  if (href && href.startsWith("#")) {
    el = (
      <a
        href={href}
        className={cls}
        onClick={(e) => {
          e.preventDefault();
          onClick?.();
          navigateTo(href);
        }}
      >
        {inner}
      </a>
    );
  } else if (href) {
    el = (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={onClick}>
        {inner}
      </a>
    );
  } else {
    el = (
      <button type={type} className={`${cls} disabled:opacity-60`} onClick={onClick} disabled={disabled}>
        {inner}
      </button>
    );
  }
  return magnetic ? <Magnetic className={className.includes("w-full") ? "w-full" : ""}>{el}</Magnetic> : el;
}
