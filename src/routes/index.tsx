import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Briefcase, Building, Building2, Calendar, ChevronRight, Clock, Flower2, Globe2, Landmark, Lightbulb, Luggage, Navigation, Repeat, Star, User } from "lucide-react";
import { PRACTICE_AREAS, STRENGTHS, UPDATES } from "@/lib/site";
import { HeroSlider } from "@/components/HeroSlider";
import { Pill, Testimonials, WhyUs } from "@/components/HomeSections";

import introImage from "@/assets/office-intro.webp.asset.json";
import heroFirst from "@/assets/hero-slide-1.webp.asset.json";
const INTRO_IMG = introImage.url;
const HERO_FIRST = heroFirst.url;
const ICONS = [Landmark, Building, Repeat, Lightbulb, User, Briefcase, Luggage, Building2];


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yehuanna Law Office | Ethiopia's Premier Law Firm" },
      { name: "description", content: "Leading law firm in Addis Ababa, Ethiopia: corporate, investment, real estate law and dispute resolution." },
      { property: "og:title", content: "Yehuanna Law Office | Ethiopia's Premier Law Firm" },
      { property: "og:description", content: "Leading law firm in Addis Ababa, Ethiopia: corporate, investment, real estate law and dispute resolution." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Yehuanna Law Office" },
      { property: "og:url", content: "https://yehuanalaw.lovable.app/" },
      { property: "og:image", content: "https://yehuanalaw.lovable.app/__l5e/assets-v1/6cbae553-4d83-4d1a-b871-fe18704de5da/yehuanna-share.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://yehuanalaw.lovable.app/__l5e/assets-v1/6cbae553-4d83-4d1a-b871-fe18704de5da/yehuanna-share.jpg" },
    ],
    links: [{ rel: "preload", as: "image", href: HERO_FIRST, fetchPriority: "high" }],
  }),
  component: Index,
});


function Index() {
  return (
    <>
      <HeroSlider />

      <section className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="reveal text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Yehuanna Law Office -<br />
            <span className="text-accent">Ethiopia's Premier Law Firm</span>
          </h2>
          <div className="mt-6 space-y-5 text-[17px] leading-loose text-foreground/80">
            <p>Yehuanna Law Office is a leading law firm in Addis Ababa, Ethiopia, providing comprehensive legal representation, legal advisory, and consultancy services to individuals, businesses, foreign investors, and organizations.</p>
            <p>As a trusted Ethiopian law firm, we advise clients on a wide range of matters, including corporate law, investment law, real estate law, and dispute resolution in Ethiopia. Our deep understanding of Ethiopian legal systems and regulatory frameworks enables us to deliver practical and effective legal solutions.</p>
            <p>We adopt a client-centered approach, recognizing that legal matters often involve significant financial, operational, and personal implications. Our firm is committed to clear communication, strategic legal analysis, and results-driven solutions tailored to each client's specific needs.</p>
            <p>Whether you are seeking a corporate lawyer in Ethiopia, a real estate lawyer in Addis Ababa, or legal support for foreign investment in Ethiopia, Yehuanna Law Office stands as your reliable legal partner.</p>
          </div>
        </div>
        <div className="relative pr-14 pt-12">
          <div className="absolute right-0 top-0 h-3/4 w-3/4 bg-primary" />
          <img src={INTRO_IMG} alt="Yehuanna Law Office in Addis Ababa" loading="lazy" decoding="async" className="reveal relative w-full object-cover" />
        </div>
      </section>

      <WhyUs />

      <section className="relative bg-secondary py-16">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-repeat"
          style={{
            backgroundImage:
              "url(data:image/svg+xml;base64,PHN2ZyAgZmlsbD0icmdiYSgwLDAsMCwwLjAzKSIgaGVpZ2h0PSIxNjBweCIgd2lkdGg9IjgwcHgiIHZpZXdCb3g9IjAgMCA4MCAxNjAiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTQxLjEyLDQwLDUzLDE2LjI4LDYwLjYyLDFIODBWMEg1OC44OEw0MCwzNy43NiwyMS4xMiwwSDBWMUgxOS4zOEwyNywxNi4yOCwzOC44OCw0MCwxOS4zOCw3OUgwdjJIMTkuMzhsMTkuNSwzOS0xOS41LDM5SDB2MUgyMS4xMkw0MCwxMjIuMjQsNTguODgsMTYwSDgwdi0xSDYwLjYybC0xOS41LTM5LDE5LjUtMzlIODBWNzlINjAuNjJaTTQwLDExNy43NiwyMS4xMiw4MCw0MCw0Mi4yNCw1OC44OCw4MFoiLz48L3N2Zz4=)",
            backgroundSize: "50px 70px",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 text-center">
          <Pill>Our Legal Services</Pill>
          <h2 className="reveal mt-5 font-display text-4xl font-bold text-primary">Legal Practices Areas</h2>
          <p className="mx-auto mt-4 max-w-6xl text-lg leading-loose text-foreground/80">Whether advising on complex commercial transactions, regulatory compliance, or dispute resolution, our attorneys work diligently to protect clients' interests while minimizing legal risk.</p>
          <div className="mt-10 grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE_AREAS.slice(0, 8).map((p, i) => {
              const Icon = ICONS[i % ICONS.length]!;
              return (
                <Link key={p.slug} to="/practice-areas/$slug" params={{ slug: p.slug }} className="reveal rounded-3xl border bg-card p-4 pb-8 transition-all hover:-translate-y-2 hover:shadow-xl">
                  <div className="grid h-20 w-24 place-items-center rounded-xl border"><Icon className="h-9 w-9 text-accent" /></div>
                  <h3 className="reveal mt-5 font-display text-xl font-bold text-primary">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-foreground/80">{p.text}</p>
                </Link>
              );
            })}
          </div>
          <Link to="/practice-areas" className="mt-8 inline-flex items-center gap-2 rounded border-2 border-accent bg-muted px-12 py-3 text-lg font-medium hover:bg-accent">
            View all Practice Areas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Testimonials />

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="reveal text-center font-display text-4xl font-bold text-primary">Legal Updates</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {UPDATES.map((u) => (
              <div key={u.slug} className="reveal overflow-hidden rounded-lg bg-card pb-8 text-center shadow-sm">
                <img src={u.image} alt={u.title} width={400} height={250} loading="lazy" className="aspect-[8/5] w-full object-cover" />
                <h3 className="reveal mt-6 px-4 text-lg font-medium leading-relaxed">{u.title}</h3>
                <span className="mt-3 inline-flex items-center gap-2 bg-primary px-5 py-1 font-semibold text-accent"><Calendar className="h-4 w-4" />{u.date}</span>
                <div>
                  <Link to="/legal-updates/$slug" params={{ slug: u.slug }} className="mt-3 inline-flex items-center gap-1 border-2 border-accent px-5 py-1 hover:bg-accent">
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
