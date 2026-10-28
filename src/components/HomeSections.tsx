import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Clock, Flower2, Globe2, Navigation, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STRENGTHS } from "@/lib/site";

const STRENGTH_ICONS = [Flower2, Clock, Navigation, Globe2];
// Real client reviews supplied by Yehuanna Law Office — verified by the firm.
const REVIEWS: { name: string; text: string }[] = [
  { name: "Eden Deginet", text: "I had an excellent experience with Mr. Yehuanna Law Office when I needed notary services for my immigration documents. He was professional, efficient and charges a fair fee. I highly recommend him to anyone in need of reliable notary services, especially for immigration-related matters." },
  { name: "Henok Tsega", text: "Through my encounter with this office, I have seen the great talent, dedication and commitment to achieve the needs of the clients and customers. I am really grateful to what you did and keep on doing it." },
  { name: "Gebregziabher Alemu", text: "A local law firm with a truly global understanding and depth. As a frequent client, their services have always been dynamic, innovative and truly integrated." },
  { name: "Berhan Gobeze", text: "Sharp, fast, professional. Yehuanna came highly recommended and he met all of our expectations. As diaspora that do not understand labor laws, we had many questions, at times repeatedly. Yehuanna was easy to understand, patient and took time to explain the law using real cases he worked with. Michael gave us advice to protect our company from liability. We will use yehuanna again undoubtedly." },
];

export function Pill({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-block rounded-xl border px-4 py-2 font-semibold ${dark ? "border-primary-foreground/20 bg-primary-foreground/15 text-primary-foreground" : "border-accent/40 bg-secondary text-foreground"}`}>
      {children}
    </span>
  );
}

export function WhyUs() {
  return (
      <section className="bg-navy-gradient py-16 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <Pill dark>Why choose our law office</Pill>
          <h2 className="reveal mt-5 font-display text-3xl font-bold text-accent">What Us</h2>
          <p className="mx-auto mt-4 max-w-6xl text-lg leading-loose opacity-90">Yehuanna Law Office operates with a client-focused approach, recognizing that legal challenges often involve significant financial, operational, and personal consequences. Our law firm prioritizes clear communication, strategic legal analysis, and practical solutions tailored to each client's specific needs.</p>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {STRENGTHS.map((s, i) => {
              const Icon = STRENGTH_ICONS[i % STRENGTH_ICONS.length] ?? Flower2;
              return (
                <div key={s.title} className="reveal rounded-lg bg-navy-deep/70 p-6 transition-transform hover:-translate-y-2">
                  <Icon className="mx-auto h-12 w-12 fill-accent text-accent" />
                  <h3 className="reveal mt-5 font-display text-xl font-bold text-accent">{s.title}</h3>
                  <p className="mt-3 leading-loose opacity-90">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5 shrink-0" aria-label="Google" role="img">
      <path className="fill-google-yellow" d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 32 14.1l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5Z" />
      <path className="fill-google-red" d="m6.3 14.7 6.6 4.8A12 12 0 0 1 32 14.1l5.7-5.7A20 20 0 0 0 6.3 14.7Z" />
      <path className="fill-google-green" d="M24 44c5.2 0 9.9-2 13.5-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.6 5.1A20 20 0 0 0 24 44Z" />
      <path className="fill-google-blue" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4 5.6l6.2 5.2A20 20 0 0 0 44 24c0-1.2-.1-2.4-.4-3.5Z" />
    </svg>
  );
}

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [position, setPosition] = useState({ start: true, end: false });
  const updatePosition = () => {
    const el = track.current;
    if (el) setPosition({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  };
  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild;
    const distance = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  if (REVIEWS.length === 0) return null;
  return (
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <Pill>Top-tier Law Office in Addis Ababa</Pill>
          <h2 className="reveal mt-5 font-display text-4xl font-bold text-primary">Customer Testimonials</h2>
          <div className="mt-8 grid items-center gap-6 md:grid-cols-[260px_1fr]">
            <div>
              <p className="text-3xl font-bold uppercase text-foreground">Excellent</p>
              <div aria-label="5 out of 5 stars" className="mt-2 flex justify-center gap-0.5 text-google-yellow">{Array.from({ length: 5 }).map((_, i) => <Star key={i} aria-hidden="true" className="h-9 w-9 fill-current" />)}</div>
              <p className="mt-2 text-lg text-foreground">Client reviews</p>
              <p aria-label="Google" className="mt-1 text-5xl font-medium tracking-tight">
                <span className="text-google-blue">G</span><span className="text-google-red">o</span><span className="text-google-yellow">o</span><span className="text-google-blue">g</span><span className="text-google-green">l</span><span className="text-google-red">e</span>
              </p>
            </div>
            <div className="min-w-0">
            <div ref={track} id="google-reviews" onScroll={updatePosition} tabIndex={0} aria-label="Google customer reviews" role="region" className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-ring [scrollbar-width:thin]">
              {REVIEWS.map((r, i) => (
                <div key={r.name} className="min-h-[240px] w-[min(380px,88vw)] shrink-0 snap-start rounded-2xl bg-muted p-5 text-left">
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-muted-foreground/70 text-xl text-primary-foreground">{r.name.charAt(0).toUpperCase()}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">{r.name}</p>
                      <p className="text-sm text-muted-foreground">Client review</p>
                    </div>
                    <GoogleMark />
                  </div>
                  <div aria-label="5 out of 5 stars" className="mt-3 flex items-center gap-0.5 text-google-yellow">{Array.from({ length: 5 }).map((_, i) => <Star key={i} aria-hidden="true" className="h-5 w-5 fill-current" />)}</div>
                  <p id={`review-${i}`} className={`mt-3 text-lg leading-relaxed text-foreground ${expanded.includes(r.name) ? "" : "line-clamp-4"}`}>{r.text}</p>
                  {r.text.length > 160 && <Button variant="link" className="mt-1 h-auto px-0 py-1 text-muted-foreground" aria-expanded={expanded.includes(r.name)} aria-controls={`review-${i}`} onClick={() => setExpanded((names) => names.includes(r.name) ? names.filter((name) => name !== r.name) : [...names, r.name])}>{expanded.includes(r.name) ? "Read less" : "Read more"}</Button>}
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-center gap-2 md:justify-end">
              <Button variant="outline" size="icon" className="rounded-full" aria-label="Previous reviews" title="Previous reviews" aria-controls="google-reviews" disabled={position.start} onClick={() => move(-1)}><ChevronLeft /></Button>
              <Button variant="outline" size="icon" className="rounded-full" aria-label="Next reviews" title="Next reviews" aria-controls="google-reviews" disabled={position.end} onClick={() => move(1)}><ChevronRight /></Button>
            </div>
            </div>
          </div>
        </div>
      </section>
  );
}
