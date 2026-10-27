import { createFileRoute, Link } from "@tanstack/react-router";
import { Gavel } from "lucide-react";
import { PageHeader } from "@/components/SiteLayout";
import { PRACTICE_AREAS } from "@/lib/site";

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
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        {PRACTICE_AREAS.map((p) => (
          <Link key={p.slug} to="/practice-areas/$slug" params={{ slug: p.slug }} className="flex gap-4 border bg-card p-6 hover:border-accent">
            <Gavel className="h-7 w-7 shrink-0 text-accent" />
            <div>
              <h2 className="font-display text-2xl font-bold text-primary">{p.title}</h2>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
