import { newestFirst, type Member } from "@/data/projects";
import ModuleLabel from "../motifs/ModuleLabel";
import Crosshairs from "../hud/Crosshairs";
import DotGrid from "../reactbits/DotGrid";
import ProjectRows from "./ProjectRows";
import styles from "./WorkArchive.module.css";

// The /work page: every project, laid out like the home page's Work section
export default function WorkArchive({ parties }: { parties: Record<string, Member[]> }) {
  const n = newestFirst.length;
  return (
    <section id="work" className={styles.archive}>
      <DotGrid className={styles.dots} />
      <Crosshairs />
      <header className={`section-head ${styles.head}`}>
        <div>
          <ModuleLabel n="01" text="Archive" />
          <h1 className={styles.title}>Work</h1>
        </div>
        <p className={styles.aside}>
          {n} {n === 1 ? "project" : "projects"}, newest first
        </p>
      </header>
      <ProjectRows items={newestFirst} parties={parties} />
    </section>
  );
}
