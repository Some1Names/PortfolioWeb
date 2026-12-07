import Image from "next/image";
import { projectAnchor, type Member, type Project } from "@/data/projects";
import ArtSlot from "../motifs/ArtSlot";
import styles from "./ProjectCard.module.css";

// Decoration drawn behind a project's placeholder until a real screenshot exists
function Decor({ p }: { p: Project }) {
  if (p.art === "docs") {
    return (
      <>
        <div className={`${styles.doc} ${styles.docBack}`} />
        <div className={`${styles.doc} ${styles.docFront}`}>
          <span style={{ width: "60%", height: 8, background: "var(--line-3)" }} />
          <span />
          <span style={{ width: "80%" }} />
          <span style={{ width: "85%" }} />
          <span style={{ width: "50%" }} />
          <i />
        </div>
      </>
    );
  }
  return (
    <>
      {p.art === "grid" ? <div className={styles.grid} /> : <div className={styles.floor} />}
      {p.art === "floor" && (
        <>
          <div className={styles.barA} />
          <div className={styles.barB} />
        </>
      )}
      {p.art === "grid" && (
        <div className={styles.pixels} aria-hidden="true">
          {Array.from({ length: 48 }, (_, i) => {
            const r = Math.floor(i / 8);
            const c = i % 8;
            const on = (r + c) % 2 === 0 && c >= r;
            return <i key={i} style={{ background: on ? (c % 3 === 0 ? "var(--muted)" : "var(--accent)") : "transparent" }} />;
          })}
        </div>
      )}
    </>
  );
}

// One teammate as a small avatar; the name and role show in a tooltip on hover and keyboard focus.
// With a GitHub profile the avatar links to it.
function Avatar({ m }: { m: Member }) {
  const label = `${m.name}${m.login ? ` (@${m.login})` : ""}, ${m.role}`;
  const face = m.avatar ? (
    <Image src={m.avatar} alt="" width={28} height={28} className={styles.avatarImg} />
  ) : (
    <span className={`${styles.initials} ${m.open ? styles.initialsOpen : ""}`}>{m.initials}</span>
  );
  const tip = (
    <span className={styles.tip} aria-hidden="true">
      {m.name}
      <small>{m.role}</small>
    </span>
  );
  const cls = `${styles.avatar} ${m.me ? styles.avatarMe : ""}`;
  return m.href ? (
    <a href={m.href} target="_blank" rel="noreferrer" className={cls} aria-label={label}>
      {face}
      {tip}
    </a>
  ) : (
    <span className={cls} role="img" aria-label={label} tabIndex={0}>
      {face}
      {tip}
    </span>
  );
}

// A project in the Work grid (home page and /work): picture, what it is, the stack, the team, links
export default function ProjectCard({ p, party }: { p: Project; party: Member[] }) {
  return (
    <article id={projectAnchor(p)} className={styles.card} data-part="card">
      <div className={styles.media} data-part="media">
        <div className={styles.mediaInner} data-part="media-inner">
          <ArtSlot
            fig={p.figure}
            label={p.placeholder}
            src={p.image}
            alt={p.imageAlt ?? `${p.title} screenshot`}
            sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.slot}
          >
            <Decor p={p} />
          </ArtSlot>
        </div>
      </div>

      <div className={`${styles.body} web-grid`}>
        <div className={styles.meta} data-part="reveal">
          <span className={`outline-num ${styles.num}`}>{p.id}</span>
          <span className={p.statusDashed ? styles.statusDashed : styles.status}>
            {p.statusDashed ? p.status : `${p.year} · ${p.status}`}
          </span>
        </div>
        <h3 className={styles.title} data-part="reveal">
          {p.title}
        </h3>
        <p className={styles.desc} data-part="reveal">
          {p.description}
        </p>
        <div className={styles.stack} data-part="reveal">
          <span>Stack</span>
          <span>{p.stack}</span>
        </div>

        <div className={styles.foot} data-part="reveal">
          <div className={styles.party}>
            <span className={styles.partyLabel}>Party</span>
            <div className={styles.avatars}>
              {party.map((m) => (
                <Avatar key={m.login ?? m.name} m={m} />
              ))}
            </div>
          </div>
          <div className={styles.actions}>
            {p.links.map((l) => {
              // other sites (live demo, GitHub) open in a new tab
              const external = l.href.startsWith("http");
              return (
                <a
                  key={l.label}
                  href={l.href}
                  className={`btn ${l.solid ? "btn-solid" : ""}`}
                  {...(external && { target: "_blank", rel: "noreferrer" })}
                >
                  {l.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
