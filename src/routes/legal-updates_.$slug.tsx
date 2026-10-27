import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { UPDATES } from "@/lib/site";
import { ARTICLES } from "@/lib/articles";

export const Route = createFileRoute("/legal-updates_/$slug")({
  loader: ({ params }) => {
    const u = UPDATES.find((x) => x.slug === params.slug);
    if (!u) throw notFound();
    return u;
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.title} | Yehuanna Law Office` : "Unavailable";
    const d = loaderData?.summary ?? "";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  component: Article,
});

function Line({ text }: { text: string }) {
  if (text.startsWith("### ")) return <h2 className="pt-2 font-display text-3xl font-bold text-accent">{text.slice(4)}</h2>;
  const bold = text.match(/^\*\*(.+)\*\*$/);
  if (bold) return <p className="pt-2 font-bold text-foreground">{bold[1]!.replace(/\\/g, "")}</p>;
  if (text.startsWith("✔️")) return <p className="flex items-center gap-2"><Check className="h-5 w-5 shrink-0 stroke-[3] text-whatsapp" />{text.replace("✔️", "").trim()}</p>;
  if (text.startsWith("Contact Yehuanna Law Office")) {
    return <p><Link to="/contact" className="text-accent hover:underline">Contact Yehuanna Law Office</Link>{text.slice("Contact Yehuanna Law Office".length)}</p>;
  }
  return <p>{text.replace(/\*\*/g, "").replace(/\\/g, "")}</p>;
}

function Article() {
  const u = Route.useLoaderData();
  const body = ARTICLES[u.slug] ?? u.body;
  return (
    <article className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-4xl font-bold leading-tight text-accent">{u.title}</h1>
      <div className="mt-10 space-y-4 text-[17px] leading-loose text-foreground/85">
        {body.map((p, i) => <Line key={i} text={p} />)}
      </div>
    </article>
  );
}
