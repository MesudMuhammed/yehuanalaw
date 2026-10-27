import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/SiteLayout";
import { PRACTICE_AREAS } from "@/lib/site";

export const Route = createFileRoute("/practice-areas_/$slug")({
  loader: ({ params }) => {
    const area = PRACTICE_AREAS.find((a) => a.slug === params.slug);
    if (!area) throw notFound();
    return area;
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.title} | Yehuanna Law Office` : "Unavailable";
    const d = loaderData?.text ?? "";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
  },
  component: Area,
});

function Area() {
  const a = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow="Practice area" title={a.title} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-lg text-muted-foreground">{a.text}</p>
          <h2 className="mt-10 font-display text-3xl font-bold text-primary">How we help</h2>
          <ul className="mt-4 space-y-3">
            {a.services.map((s) => (
              <li key={s} className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />{s}</li>
            ))}
          </ul>
          <Link to="/contact" className="mt-10 inline-block bg-accent px-6 py-3 font-semibold text-accent-foreground">Talk to a lawyer</Link>
        </div>
        <aside className="bg-secondary p-6">
          <p className="mb-3 font-display text-xl font-bold text-primary">All practice areas</p>
          {PRACTICE_AREAS.map((p) => (
            <Link key={p.slug} to="/practice-areas/$slug" params={{ slug: p.slug }} className="block py-1 text-sm text-muted-foreground hover:text-primary" activeProps={{ className: "font-semibold text-primary" }}>{p.title}</Link>
          ))}
        </aside>
      </section>
    </>
  );
}
