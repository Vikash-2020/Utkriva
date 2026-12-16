import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { WorkShelf } from "@/components/sections/WorkShelf";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ChapterLabel } from "@/components/ui/Chapter";
import { pageMeta } from "@/lib/seo";
import { work } from "@/content/work";

export const metadata = pageMeta({
  title: "Work: apps, AI products and platforms we have shipped",
  description:
    "BrieflyTube (500+ Play Store installs), WayFinder, DocuSense, Libify, Smart Attendance and contract engineering for frontier model teams.",
  path: "/work",
});

export default function WorkPage() {
  const delivered = work.filter((w) => w.status === "live" || w.status === "ongoing").length;
  const building = work.length - delivered;
  return (
    <PageTransition>
      <PageHero
        label="Our work"
        title={
          <>
            Everything we have built, and what we are <span className="em">building</span> next.
          </>
        }
        lede={
          <p>
            {delivered} delivered, {building} in progress. Products first, contract work second. Each one started as something we wanted to exist.
          </p>
        }
      />
      <section className="pb-24" aria-labelledby="index-title">
        <div className="wrap">
          <h2 id="index-title" className="sr-only">
            Project index
          </h2>
          <WorkIndex />
        </div>
      </section>
      <WorkShelf
        heading={
          <div>
            <ChapterLabel>The shelf</ChapterLabel>
            <h2 className="display h-md mt-5">
              Walk along the <span className="em">shelf.</span>
            </h2>
          </div>
        }
      />
      <ClosingCTA />
    </PageTransition>
  );
}
