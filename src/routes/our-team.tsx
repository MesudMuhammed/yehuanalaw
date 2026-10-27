import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/SiteLayout";
import { TEAM } from "@/lib/site";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: [
      { title: "Our Team | Yehuanna Law Office" },
      { name: "description", content: "Meet the lawyers of Yehuanna Law Office in Addis Ababa." },
      { property: "og:title", content: "Our Team | Yehuanna Law Office" },
      { property: "og:description", content: "Meet the lawyers of Yehuanna Law Office." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Team,
});

function Team() {
  return (
    <>
      <PageHeader eyebrow="Meet our team" title="Our Team" />
      <section className="mx-auto grid max-w-4xl gap-8 px-4 py-16 sm:grid-cols-2">
        {TEAM.map((m) => (
          <div key={m.name} className="border-t-4 border-accent bg-secondary p-8 text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary font-display text-3xl text-accent">
              {m.name.split(" ").map((w) => w[0]).join("")}
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-primary">{m.name}</h2>
            <p className="text-sm text-muted-foreground">{m.role}</p>
          </div>
        ))}
      </section>
    </>
  );
}
