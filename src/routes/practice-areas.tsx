import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gavel } from "lucide-react";
import { PageHeader } from "@/components/SiteLayout";
import { PRACTICE_AREAS } from "@/lib/site";
import { practiceImage } from "@/lib/practice-details";

export const Route = createFileRoute("/practice-areas")({
  head: () => ({
    meta: [
      { title: "Practice Areas | Yehuanna Law Office" },
      { name: "description", content: "Corporate, banking, litigation, IP, family, employment, immigration and real estate law in Ethiopia." },
      { property: "og:title", content: "Practice Areas | Yehuanna Law Office" },
      { property: "og:description", content: "Our legal services across fourteen practice areas in Ethiopia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Practice,
});

function Practice() {
  return (
    <>
      <PageHeader eyebrow="Our legal services" title="Practice Areas" />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {PRACTICE_AREAS.map((p) => {
          const img = practiceImage(p.slug);
          return (
            <Link key={p.slug} to="/practice-areas/$slug" params={{ slug: p.slug }} className="group flex flex-col overflow-hidden border bg-card transition hover:border-accent hover:shadow-lg">
              <div className="aspect-[16/9] overflow-hidden bg-primary">
                {img ? <img src={img} alt={p.title} loading="lazy" width={1536} height={864} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center"><Gavel className="h-10 w-10 text-accent" /></div>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-bold text-primary">{p.title}</h2>
                <p className="mt-2 flex-1 text-muted-foreground">{p.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
