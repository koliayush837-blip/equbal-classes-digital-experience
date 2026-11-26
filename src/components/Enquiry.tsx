import { useEffect, useState, type ChangeEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS, PROGRAMS, waLink } from "../data";
import { sceneCommon, useMM } from "../lib/motion";
import { PROGRAM_EVENT } from "./Programs";
import Button from "./Button";
import Split from "./Split";

type Values = { student: string; parent: string; phone: string; grade: string; program: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { student: "", parent: "", phone: "", grade: "", program: "", message: "" };
const GRADES = ["Nursery – Class 2", ...Array.from({ length: 10 }, (_, i) => `Class ${i + 3}`).slice(0, 8), "Class 11", "Class 12", "Other"];
const PROGRAM_OPTIONS = [...PROGRAMS.map((p) => `${p.title[0]} ${p.title[1]}`), "Not sure yet"];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.student.trim().length < 2) e.student = "Please enter the student’s name.";
  if (v.parent.trim().length < 2) e.parent = "Please enter the parent’s name.";
  const digits = v.phone.replace(/[\s\-()]/g, "").replace(/^(\+?91|0)/, "");
  if (!v.phone.trim()) e.phone = "Please enter a phone number.";
  else if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a valid 10-digit mobile number.";
  if (!v.grade) e.grade = "Please select a class / grade.";
  if (!v.program) e.program = "Please choose a program of interest.";
  return e;
}

type FieldProps = {
  id: keyof Values;
  label: string;
  value: string;
  error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
  kind?: "input" | "select" | "textarea";
  type?: string;
  options?: string[];
  autoComplete?: string;
  inputMode?: "tel" | "text";
  optional?: boolean;
};

function Field({ id, label, value, error, onChange, onBlur, kind = "input", type = "text", options, autoComplete, inputMode, optional }: FieldProps) {
  const [focus, setFocus] = useState(false);
  const floated = focus || value !== "";
  const common = {
    id,
    name: id,
    value,
    onChange,
    onFocus: () => setFocus(true),
    onBlur: () => {
      setFocus(false);
      onBlur();
    },
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-err` : undefined,
    className:
      "peer w-full appearance-none rounded-none border-0 border-b bg-transparent pb-2.5 pt-7 text-[16px] text-ink outline-none transition-colors duration-300 " +
      (error ? "border-[#b4432f]" : "border-ink/25 hover:border-ink/50"),
  };
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 top-0 origin-left transition-[transform,color] duration-500 ease-out-expo ${
          floated ? "translate-y-0 scale-[0.74] text-teal-deep" : "translate-y-[1.65rem] scale-100 text-ink/55"
        } ${error && floated ? "!text-[#b4432f]" : ""} text-[16px]`}
      >
        {label}
        {optional && <span className="text-ink/35"> (optional)</span>}
      </label>
      {kind === "select" ? (
        <>
          <select {...common} required={false}>
            <option value="" />
            {options?.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown size={18} className="pointer-events-none absolute bottom-3 right-0 text-ink/50" />
        </>
      ) : kind === "textarea" ? (
        <textarea {...common} rows={3} className={common.className + " resize-none"} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} inputMode={inputMode} />
      )}
      <span
        className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-teal transition-transform duration-500 ease-out-expo ${focus ? "scale-x-100" : "scale-x-0"}`}
      />
      <div className="min-h-[1.4rem] pt-1.5">
        <AnimatePresence>
          {error && (
            <motion.p
              id={`${id}-err`}
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[13px] font-medium text-[#b4432f]"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Enquiry() {
  const [v, setV] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const errors = validate(v);
  const shown = (k: keyof Values) => ((touched[k] || submitted) && errors[k] ? errors[k] : undefined);

  const ref = useMM<HTMLElement>((c, el) => {
    if (c.reduce) return;
    sceneCommon(el, c);
  });

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<string>).detail;
      if (d) setV((s) => ({ ...s, program: d }));
    };
    window.addEventListener(PROGRAM_EVENT, on);
    return () => window.removeEventListener(PROGRAM_EVENT, on);
  }, []);

  const bind = (k: keyof Values) => ({
    value: v[k],
    error: shown(k),
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setSent(false);
      setV((s) => ({ ...s, [k]: e.target.value }));
    },
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(v);
    const first = (Object.keys(errs) as (keyof Values)[])[0];
    if (first) {
      document.getElementById(first)?.focus({ preventScroll: false });
      return;
    }
    const text = [
      "Hello Equbal Classes! I'd like to enquire about admission.",
      "",
      `Student: ${v.student.trim()}`,
      `Parent: ${v.parent.trim()}`,
      `Phone: ${v.phone.trim()}`,
      `Class / Grade: ${v.grade}`,
      `Interested program: ${v.program}`,
      v.message.trim() ? `Message: ${v.message.trim()}` : "",
    ]
      .filter((l, i, a) => l || (i > 0 && a[i - 1] !== ""))
      .join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-ivory pb-24 pt-8 lg:pb-40 lg:pt-12">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="border-t border-ink/15 pt-16 lg:pt-24" />
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p data-reveal className="font-num text-[11px] font-bold uppercase tracking-[0.3em] text-teal-deep">
              (06) &nbsp;Contact
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,10.5vw,5.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-ink lg:text-[clamp(2.8rem,5vw,5.6rem)]">
              <span data-words className="block"><Split text="Your learning" /></span>
              <span data-words className="block"><Split text="journey" /></span>
              <span data-words className="block font-serif font-normal normal-case italic tracking-[-0.03em] text-teal-deep"><Split text="starts here." /></span>
            </h2>
            <p data-reveal className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink/70">
              Tell us a little about the student and we’ll continue the conversation on WhatsApp.
            </p>
            <div data-reveal className="mt-10 space-y-5 border-t border-ink/15 pt-8">
              <a href={waLink("Hello Equbal Classes!")} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center bg-teal text-navy transition-transform duration-500 group-hover:-rotate-6">
                  <MessageCircle size={22} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block font-num text-[11px] font-bold uppercase tracking-[0.22em] text-ink/55">WhatsApp</span>
                  <span className="block font-num text-xl font-extrabold tracking-tight text-ink">{BUSINESS.whatsappDisplay}</span>
                </span>
              </a>
              <p className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center border border-ink/25 text-ink">
                  <MapPin size={20} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block font-num text-[11px] font-bold uppercase tracking-[0.22em] text-ink/55">Location</span>
                  <span className="block font-display text-xl font-semibold tracking-tight text-ink">{BUSINESS.place}</span>
                </span>
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="lg:col-span-7 lg:pl-10" aria-label="Enquiry form">
            <div data-reveal className="grid gap-x-10 sm:grid-cols-2">
              <Field id="student" label="Student Name" autoComplete="off" {...bind("student")} />
              <Field id="parent" label="Parent Name" autoComplete="name" {...bind("parent")} />
              <Field id="phone" label="Phone Number" type="tel" inputMode="tel" autoComplete="tel" {...bind("phone")} />
              <Field id="grade" label="Class / Grade" kind="select" options={GRADES} {...bind("grade")} />
              <div className="sm:col-span-2">
                <Field id="program" label="Interested Program" kind="select" options={PROGRAM_OPTIONS} {...bind("program")} />
              </div>
              <div className="sm:col-span-2">
                <Field id="message" label="Message" kind="textarea" optional {...bind("message")} />
              </div>
            </div>

            <div data-reveal className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Button type="submit" variant="dark" className="w-full sm:w-auto sm:px-10">
                Send on WhatsApp
              </Button>
              <p className="text-[13px] leading-relaxed text-ink/60 sm:max-w-[16rem]">
                This opens WhatsApp with your details filled in. Nothing is sent until you press send.
              </p>
            </div>
            <div aria-live="polite" className="mt-5 min-h-[3rem]">
              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border-l-2 border-teal pl-4 text-[14px] leading-relaxed text-ink/80"
                  >
                    Your enquiry is ready in WhatsApp. Please press <strong>send</strong> there to reach us — if it didn’t open,{" "}
                    <a className="font-semibold underline decoration-teal underline-offset-4" href={waLink()} target="_blank" rel="noopener noreferrer">
                      tap here to chat
                    </a>
                    .
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
