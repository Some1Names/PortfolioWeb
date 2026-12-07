"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Member, Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectGrid.module.css";

// The project cards in a grid: 2 columns on the home page, 3 on /work (fewer on smaller screens).
// The cards wipe in one after another when the grid scrolls into view.
export default function ProjectGrid({
  items,
  parties,
  variant,
}: {
  items: Project[];
  parties: Record<string, Member[]>;
  variant: "home" | "archive";
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>('[data-part="card"]');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 80%" },
        defaults: { ease: "power3.out" },
      });
      cards.forEach((card, i) => {
        const at = i * 0.08;
        tl.fromTo(
          card.querySelector('[data-part="media"]'),
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power4.inOut" },
          at,
        )
          .from(card.querySelector('[data-part="media-inner"]'), { scale: 1.08, duration: 1.4 }, at)
          .from(card.querySelectorAll('[data-part="reveal"]'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.06 }, at + 0.3);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${styles.grid} ${variant === "home" ? styles.home : styles.archive}`}>
      {items.map((p) => (
        <ProjectCard key={p.id} p={p} party={parties[p.id] ?? p.party} />
      ))}
    </div>
  );
}
