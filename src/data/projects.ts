export type Member = {
  initials: string;
  name: string;
  role: string;
  login?: string; // GitHub username
  avatar?: string; // GitHub avatar URL (filled in from the GitHub API)
  href?: string; // GitHub profile; the whole row links here
  me?: boolean;
  open?: boolean; // empty "looking for teammates" slot
};

export type Project = {
  id: string;
  title: string;
  year: string;
  status: string;
  statusDashed?: boolean;
  description: string;
  stack: string;
  figure: string;
  image?: string; // put a screenshot in public/ and set e.g. "/projects/manga.webp"
  imageAlt?: string; // what the image shows (defaults to "<title> screenshot")
  placeholder: string;
  art: "grid" | "floor" | "docs";
  // GitHub repo ("owner/name"): its contributors become the party, with avatars and profile links
  repo?: string;
  // role shown per GitHub login; contributors without one show their commit count
  roles?: Record<string, string>;
  // shown when there is no repo, or when GitHub can't be reached
  party: Member[];
  links: { label: string; href: string; solid?: boolean }[];
};

const ME = "Some1Names";
const me = (role: string): Member => ({
  initials: "UF",
  name: "Uefa",
  role,
  login: ME,
  href: `https://github.com/${ME}`,
  me: true,
});

export const projects: Project[] = [
  {
    id: "01",
    title: "PirahusNext",
    year: "2025",
    status: "Live",
    description:
      "Event platform for a university mentorship tradition, where seniors are paired with juniors as \"code siblings\": four minigames, a points shop, leaderboards and role-based admin dashboards.",
    stack: "Next.js · GSAP · R3F · Zustand",
    figure: "FIG. 1.1 — KEY VISUAL / LOGO",
    image: "/projects/pirahusnext.jpg",
    imageAlt: "PirahusNext key visual: the glowing Pirahus Next logo on a dark blue background",
    placeholder: "[ SCREENSHOT: MINIGAMES ]",
    art: "floor",
    repo: "Some1Names/PirahusNext",
    roles: { [ME]: "Idea founder · Frontend · System design" },
    party: [me("Idea founder · Frontend · System design")],
    links: [
      { label: "Live ↗", href: "https://pirahus-next.vercel.app/", solid: true },
      { label: "Code ↗", href: "https://github.com/Some1Names/PirahusNext" },
    ],
  },
  {
    id: "02",
    title: "YafuuGallery",
    year: "2026",
    status: "Shipped",
    description:
      "A multi-author manga reading platform. PDF chapters open in a reader that switches between vertical scroll and paged modes, with bookmarks, reading progress, comments and translations.",
    stack: "Next.js · TS · Prisma · Postgres",
    figure: "FIG. 2.1 — HOME / FEATURED MANGA",
    image: "/projects/yafuugallery.webp",
    imageAlt: "YafuuGallery home page: the featured manga Dome Disaster and a Continue Reading shelf",
    placeholder: "[ SCREENSHOT: MANGA READER ]",
    art: "grid",
    repo: "Some1Names/YafuuGallery",
    roles: { [ME]: "Design · Full-stack" },
    party: [me("Design · Full-stack")],
    links: [
      { label: "Live ↗", href: "https://yafuu-gallery.vercel.app/", solid: true },
      { label: "Code ↗", href: "https://github.com/Some1Names/YafuuGallery" },
    ],
  },
  {
    id: "03",
    title: "AntiLonely",
    year: "2026",
    status: "Live",
    description:
      "An anonymous community of topic rooms, made to look like a student's notebook: post, react and reply without anyone knowing it's you, with private rooms, notifications and an admin dashboard for reports and bans.",
    stack: "Next.js · Prisma · Supabase · Better Auth",
    figure: "FIG. 3.1 — HOME / ROOM BOARD",
    image: "/projects/antilonely.webp",
    imageAlt: "AntiLonely home page: notebook-paper rooms taped to the board and the cat mascot waving",
    placeholder: "[ SCREENSHOT: ROOMS ]",
    art: "docs",
    repo: "Some1Names/AntiLonely",
    roles: { [ME]: "Design · Full-stack" },
    party: [me("Design · Full-stack")],
    links: [
      { label: "Live ↗", href: "https://antilonely.vercel.app/", solid: true },
      { label: "Code ↗", href: "https://github.com/Some1Names/AntiLonely" },
    ],
  },
  {
    id: "04",
    title: "ACS Crawlers",
    year: "2026",
    status: "Shipped",
    description:
      "A deck-building dungeon crawler set in a university building at 3 a.m.: climb five floors in first person, fight syntax bugs and deadline demons with combo-chained cards, and beat the final exam at the top. An object-oriented programming course project.",
    stack: "React · TS · Vite · Canvas",
    figure: "FIG. 4.1 — COMBAT / CARD HAND",
    image: "/projects/acscrawlers.webp",
    imageAlt: "ACS Crawlers combat: a syntax bug and a ghost teammate in a school corridor, three cards in hand",
    placeholder: "[ SCREENSHOT: COMBAT ]",
    art: "grid",
    repo: "Some1Names/acscrawler",
    roles: { [ME]: "Game design · Full-stack" },
    party: [me("Game design · Full-stack")],
    links: [{ label: "Code ↗", href: "https://github.com/Some1Names/acscrawler", solid: true }],
  },
];

// the newest project (highest year; the last listed wins a tie, since the list runs oldest first), shown on the cover
export const latestProject = projects.reduce((a, b) => (Number(b.year) >= Number(a.year) ? b : a));
// the projects newest first (the list above runs oldest first), as the Work grid and /work show them
export const newestFirst = [...projects].reverse();
// how many of the newest the home page's Work grid shows; the rest are on /work
export const HOME_PROJECT_COUNT = 4;
// each project's anchor in the Work section
export const projectAnchor = (p: Project) => `project-${p.id}`;

// the projects a skill's "used in" names (matched on the start of each project's title)
export const projectsUsing = (usedIn: string) =>
  projects.filter((p) => usedIn.toLowerCase().includes(p.title.split(" ")[0].toLowerCase().slice(0, 5)));
