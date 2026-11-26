/**
 * Central, editable content for Equbal Classes.
 *
 * IMAGERY: the photographs below are illustrative classroom placeholders.
 * Replace the files in src/assets with real Equbal Classes photographs
 * (same file names, or update the imports) when they are available.
 *
 * PROGRAMS: sample programs — edit once the actual course list is confirmed.
 */
import hero from "./assets/hero.jpg";
import notes from "./assets/notes.jpg";
import teacher from "./assets/teacher.jpg";
import group from "./assets/group.jpg";
import room from "./assets/room.jpg";
import books from "./assets/books.jpg";
import math from "./assets/math.jpg";
import reading from "./assets/reading.jpg";

export const IMG = { hero, notes, teacher, group, room, books, math, reading };

export const BUSINESS = {
  name: "EQUBAL CLASSES",
  place: "Kharadi, Pune",
  whatsappDisplay: "+91 91758 91704",
  whatsappNumber: "919175891704",
  rating: 4.8,
  reviews: 16,
};

export const waLink = (text?: string) =>
  `https://wa.me/${BUSINESS.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "approach", label: "Learning Approach" },
  { id: "contact", label: "Contact" },
];

export type Program = {
  id: string;
  no: string;
  title: [string, string];
  tag: string;
  desc: string;
  img: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "foundation",
    no: "01",
    title: ["Foundation", "Learning"],
    tag: "Primary & Middle School",
    desc: "Concept-first learning that builds strong habits and curiosity in the early years.",
    img: IMG.reading,
  },
  {
    id: "secondary",
    no: "02",
    title: ["Secondary", "Support"],
    tag: "Secondary School",
    desc: "Subject guidance, regular practice and steady feedback through the school year.",
    img: IMG.group,
  },
  {
    id: "mathscience",
    no: "03",
    title: ["Maths &", "Science"],
    tag: "Core Subjects",
    desc: "Clear reasoning, worked examples and problem solving that makes concepts click.",
    img: IMG.math,
  },
  {
    id: "language",
    no: "04",
    title: ["Language &", "Expression"],
    tag: "English & Communication",
    desc: "Reading, writing and speaking with clarity, so students can express what they know.",
    img: IMG.notes,
  },
];

export const STEPS = [
  { no: "01", title: "Understand", text: "Build conceptual clarity.", img: IMG.teacher },
  { no: "02", title: "Practice", text: "Apply what you learn.", img: IMG.math },
  { no: "03", title: "Improve", text: "Identify learning gaps.", img: IMG.group },
  { no: "04", title: "Progress", text: "Keep developing your knowledge.", img: IMG.reading },
];

export const GALLERY = [
  { src: IMG.room, alt: "A bright, quiet classroom with rows of wooden desks", caption: "The classroom", cls: "col-span-2 aspect-[16/10] lg:col-span-7" },
  { src: IMG.books, alt: "Books, a lamp and a notebook on a study desk", caption: "Tools of the trade", cls: "col-span-1 aspect-[3/4] lg:col-span-4 lg:col-start-9 lg:mt-24" },
  { src: IMG.teacher, alt: "A teacher explaining a concept at the whiteboard", caption: "Concepts, explained", cls: "col-span-2 aspect-[16/10] lg:col-span-5 lg:col-start-2 lg:aspect-[4/3]" },
  { src: IMG.reading, alt: "A student reading beside a window", caption: "Quiet reading", cls: "col-span-1 mt-8 aspect-[3/4] lg:col-span-5 lg:col-start-8 lg:mt-20 lg:aspect-[4/5]" },
  { src: IMG.group, alt: "Students studying together over open books", caption: "Learning together", cls: "col-span-1 aspect-square lg:col-span-4 lg:col-start-1" },
  { src: IMG.math, alt: "A student solving a problem at the whiteboard", caption: "Problem solving", cls: "col-span-1 mt-8 aspect-square lg:col-span-7 lg:col-start-6 lg:mt-0 lg:aspect-[16/10]" },
];
