import type { Metadata } from "next";
import Nav from "@/components/Nav";
import WorkArchive from "@/components/work/WorkArchive";
import { projectParties } from "@/lib/github";

export const metadata: Metadata = {
  title: "Work — Uefa",
  description: "Every project Uefa has designed and built.",
};

// /work: every project, newest first (the home page's Work section shows only the newest few)
export default async function WorkPage() {
  const parties = await projectParties();
  return (
    <>
      <Nav page="work" />
      <main>
        <WorkArchive parties={parties} />
      </main>
    </>
  );
}
