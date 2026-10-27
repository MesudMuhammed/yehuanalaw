import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/SiteLayout";
import { UPDATES } from "@/lib/site";

export const Route = createFileRoute("/legal-updates")({
  head: () => ({
    meta: [
      { title: "Legal Updates | Yehuanna Law Office" },
      { name: "description", content: "Legal updates on Ethiopian law from Yehuanna Law Office in Addis Ababa." },
      { property: "og:title", content: "Legal Updates | Yehuanna Law Office" },
      { property: "og:description", content: "Legal updates on Ethiopian law from Yehuanna Law Office in Addis Ababa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Updates,
});

function Updates() {
  return (
    <>
      <PageHeader title="Legal Updates" />
      <section className="bg-secondary py-8">
        <div className="mx-auto max-w-6xl space-y-8 px-4">
          {UPDATES.map((u) => (
            <article key={u.slug} className="reveal grid gap-6 bg-card p-6 shadow-sm sm:grid-cols-[200px_1fr]">
              <Link to="/legal-updates/$slug" params={{ slug: u.slug }}>
                <img src={u.image} alt={u.title} width={400} height={250} loading="lazy" className="aspect-[8/5] w-full object-cover" />
              </Link>
              <div>
                <Link to="/legal-updates/$slug" params={{ slug: u.slug }} className="text-lg font-semibold text-primary hover:text-accent">{u.title}</Link>
                <p className="mt-3 text-[17px] leading-loose text-foreground/80">{u.summary}</p>
              </div>
              <Link to="/legal-updates/$slug" params={{ slug: u.slug }} className="inline-flex items-center gap-1 text-lg hover:text-accent sm:col-start-2 -mt-3">
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
