import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, Home, Phone, Quote } from "lucide-react";
import { Pill } from "@/components/HomeSections";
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
      <section className="relative isolate flex h-[460px] items-center justify-center overflow-hidden bg-primary px-4 text-primary-foreground md:h-[560px]">
        {img && <img src={img} alt="" aria-hidden decoding="async" className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover opacity-60 blur-xl" />}
        {img && <img src={img} alt={a.title} fetchPriority="high" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-contain" />}
        <div className="absolute inset-0 -z-10 bg-primary/35" />
        <div className="mx-auto w-full max-w-5xl text-center">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]">
            <Link to="/" className="flex items-center gap-1 font-semibold text-accent"><Home className="h-4 w-4" />Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/practice-areas" className="font-semibold text-accent">Practice Areas</Link>
            <ChevronRight className="h-4 w-4" /> {a.title}
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-bold [text-shadow:0_2px_12px_rgb(0_0_0/0.6)] md:text-6xl">{a.title}</h1>
          <span className="mx-auto mt-5 block h-1 w-20 bg-accent" />
          {d && <p className="mx-auto mt-5 max-w-2xl text-lg [text-shadow:0_2px_10px_rgb(0_0_0/0.6)] md:text-xl">{d.tagline}</p>}
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3 font-semibold text-accent-foreground shadow-xl transition hover:-translate-y-0.5">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[2fr_1fr]">
        <div>
          <Pill>Overview</Pill>
          <p className="mt-5 border-l-4 border-accent pl-5 font-display text-2xl leading-snug text-primary">{a.text}</p>
          {d?.overview.map((p) => <p key={p} className="mt-6 text-[17px] leading-loose text-foreground/80">{p}</p>)}

          <h2 className="mt-14 font-display text-3xl font-bold text-primary">How we help</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {a.services.map((s, i) => (
              <div key={s} className="rounded-3xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-xl">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary font-display font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-semibold leading-snug text-primary">{s}</p>
              </div>
            ))}
          </div>

          {d && (
            <>
              <h2 className="mt-14 font-display text-3xl font-bold text-primary">Who we advise</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {d.clients.map((c) => <li key={c} className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-secondary p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{c}</li>)}
              </ul>
              <div className="mt-14 flex gap-5 rounded-3xl bg-navy-gradient p-8 text-primary-foreground shadow-xl">
                <Quote className="h-10 w-10 shrink-0 fill-accent text-accent" />
                <div>
                  <p className="font-display text-2xl font-bold text-accent">Why Yehuanna Law Office</p>
                  <p className="mt-3 leading-loose opacity-90">{d.why}</p>
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="space-y-6 md:sticky md:top-24 md:self-start">
          <div className="rounded-3xl bg-navy-gradient p-6 text-primary-foreground shadow-xl">
            <p className="font-display text-xl font-bold text-accent">Need advice?</p>
            <p className="mt-2 text-sm opacity-90">Speak with our lawyers about your matter.</p>
            <a href={PHONE_HREF} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 font-semibold text-accent-foreground"><Phone className="h-4 w-4" />{PHONE}</a>
          </div>
          <div className="rounded-3xl border bg-card p-6">
            <p className="mb-3 font-display text-xl font-bold text-primary">All practice areas</p>
            {PRACTICE_AREAS.map((p) => (
              <Link key={p.slug} to="/practice-areas/$slug" params={{ slug: p.slug }} className="flex items-center justify-between border-b border-border py-2.5 text-sm text-muted-foreground last:border-0 hover:text-primary" activeProps={{ className: "font-semibold text-primary" }}>{p.title}<ChevronRight className="h-4 w-4 text-accent" /></Link>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}
