import { Fragment } from "react";

/**
 * Masked split text. Each word (or character) lives inside an overflow-hidden
 * mask; animate the `.split-inner` children with yPercent for a kinetic reveal.
 */
export default function Split({
  text,
  chars = false,
  className = "",
  innerClassName = "",
}: {
  text: string;
  chars?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const words = text.split(" ");
  const mask = "split-mask inline-block overflow-hidden align-top pb-[0.14em] -mb-[0.14em] pr-[0.04em] -mr-[0.04em]";
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {chars ? (
              [...w].map((c, j) => (
                <span key={j} className={mask}>
                  <span className={`split-inner inline-block will-change-transform ${innerClassName}`}>{c}</span>
                </span>
              ))
            ) : (
              <span className={mask}>
                <span className={`split-inner inline-block will-change-transform ${innerClassName}`}>{w}</span>
              </span>
            )}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
