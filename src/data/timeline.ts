import type { Side } from "./site";

// Which side a tag belongs to: Art = pink, Code/Project = blue, Now = violet.
// Tags not listed here (Life, Study, ...) stay lavender.
export const tagSide: Record<string, Side | undefined> = {
  Art: "art",
  Code: "web",
  Project: "web",
  Now: "collide",
};

export const timeline = [
  { year: "2006", title: "Chapter 00", note: "Born in Thailand.", tag: "Life" },
  { year: "2024", title: "Started ACS at KMUTT", note: "Applied Computer Science: algorithms, architecture, programming language theory.", tag: "Study" },
  { year: "2026", title: "Freelance at Intech Software House", note: "Contracted as a freelance developer.", tag: "Now" },
];
