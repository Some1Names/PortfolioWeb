import { projects, newestFirst, HOME_PROJECT_COUNT, type Member } from "@/data/projects";
import Folio from "./motifs/Folio";
import ModuleLabel from "./motifs/ModuleLabel";
import Crosshairs from "./hud/Crosshairs";
import DotGrid from "./reactbits/DotGrid";
import ProjectGrid from "./work/ProjectGrid";
import styles from "./Work.module.css";

// The home page's Work section: the newest few projects as cards, and a link to /work for all of them
export default function Work({ parties }: { parties: Record<string, Member[]> }) {
  return (
    <section id="work" className={styles.work}>
      <DotGrid className={styles.dots} />
      <Crosshairs />
      <div className={styles.sheet}>Sheet 01 / 05 ——— Selected projects, 2025–2026</div>
      <header className={`section-head ${styles.head}`}>
        <div>
          <ModuleLabel n="01" text="Selected work" />
          <h2>Work</h2>
        </div>
        <div className={styles.headAside}>
          <p>Designed and built end to end, from database schema to scroll animation.</p>
        </div>
      </header>

      <ProjectGrid items={newestFirst.slice(0, HOME_PROJECT_COUNT)} parties={parties} variant="home" />

      <div className={styles.more}>
        <a href="/work" className="btn">
          See all work ({projects.length}) →
        </a>
      </div>
      <Folio page={2} />
    </section>
  );
}
