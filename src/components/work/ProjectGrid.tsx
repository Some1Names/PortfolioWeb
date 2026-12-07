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
      // one trigger per card, so cards further down (row 2, the phone column) wipe in when they
      // reach the screen; cards side by side in a row are offset by their column
      const cards = gsap.utils.toArray<HTMLElement>('[data-part="card"]');
      cards.forEach((card) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: "top 85%" },
          defaults: { ease: "power3.out" },
        });
        const at = (card.offsetLeft / Math.max(1, card.parentElement!.clientWidth)) * 0.3;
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
