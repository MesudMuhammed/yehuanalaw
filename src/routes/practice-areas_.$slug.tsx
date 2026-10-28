import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone, Quote, Users } from "lucide-react";
import { PRACTICE_AREAS, PHONE, PHONE_HREF } from "@/lib/site";
import { PRACTICE_DETAILS, practiceImage } from "@/lib/practice-details";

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
  const d = PRACTICE_DETAILS[a.slug];
  const img = practiceImage(a.slug);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        {img && <img src={img} alt={a.title} width={1536} height={864} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/30" />
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Practice area</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold md:text-6xl">{a.title}</h1>
          {d && <p className="mt-5 max-w-2xl text-lg opacity-90 md:text-xl">{d.tagline}</p>}
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-accent px-6 py-3 font-semibold text-accent-foreground">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="border-l-4 border-accent pl-5 font-display text-2xl leading-snug text-primary">{a.text}</p>
          {d?.overview.map((p) => <p key={p} className="mt-6 text-lg leading-relaxed text-muted-foreground">{p}</p>)}

          <h2 className="mt-14 font-display text-3xl font-bold text-primary">How we help</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {a.services.map((s, i) => (
              <div key={s} className="border bg-card p-5 transition hover:border-accent hover:shadow-md">
                <span className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 flex gap-2 font-semibold text-primary"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{s}</p>
              </div>
            ))}
          </div>

          {d && (
            <>
              <h2 className="mt-14 font-display text-3xl font-bold text-primary">Who we advise</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {d.clients.map((c) => <li key={c} className="flex gap-3 bg-secondary p-4"><Users className="h-5 w-5 shrink-0 text-accent" />{c}</li>)}
              </ul>
              <div className="mt-14 flex gap-4 bg-primary p-8 text-primary-foreground">
                <Quote className="h-8 w-8 shrink-0 text-accent" />
                <div>
                  <p className="font-display text-xl font-bold">Why Yehuanna Law Office</p>
                  <p className="mt-2 opacity-90">{d.why}</p>
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="space-y-6 md:sticky md:top-24 md:self-start">
          <div className="bg-accent p-6 text-accent-foreground">
            <p className="font-display text-xl font-bold">Need advice?</p>
            <p className="mt-2 text-sm">Speak with our lawyers about your matter.</p>
            <a href={PHONE_HREF} className="mt-4 flex items-center gap-2 font-semibold"><Phone className="h-4 w-4" />{PHONE}</a>
          </div>
          <div className="bg-secondary p-6">
            <p className="mb-3 font-display text-xl font-bold text-primary">All practice areas</p>
            {PRACTICE_AREAS.map((p) => (
              <Link key={p.slug} to="/practice-areas/$slug" params={{ slug: p.slug }} className="block border-b border-border py-2 text-sm text-muted-foreground last:border-0 hover:text-primary" activeProps={{ className: "font-semibold text-primary" }}>{p.title}</Link>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}
