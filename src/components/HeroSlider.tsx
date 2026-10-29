import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import s1 from "@/assets/hero-slide-1.webp.asset.json";
import s2 from "@/assets/hero-slide-2.webp.asset.json";
import s3 from "@/assets/hero-slide-3.webp.asset.json";
import s4 from "@/assets/hero-slide-4.webp.asset.json";

const SLIDES = [s1.url, s2.url, s3.url, s4.url];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((p) => (p + d + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const t = setTimeout(() => go(1), 5000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="relative isolate flex min-h-[460px] items-center justify-center overflow-hidden px-12 py-16 text-center text-primary-foreground md:min-h-[560px]">
      {SLIDES.map((src, n) => (
        <img
          key={src}
          src={src}
          alt=""
          loading={n === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={n === 0 ? "high" : "low"}
          className={`absolute inset-0 -z-10 h-full w-full object-cover transition-[opacity,transform] duration-[1500ms] ${n === i ? "scale-105 opacity-100" : "scale-100 opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--primary)_45%,transparent)_0%,transparent_75%)]" />
      <div key={i} className="max-w-4xl rounded-2xl border border-accent/40 bg-primary/55 px-6 py-8 shadow-2xl backdrop-blur-[3px] animate-in fade-in slide-in-from-bottom-4 duration-1000 md:px-12 md:py-10">
        <h1 className="font-display text-3xl font-bold tracking-wider text-accent [text-shadow:0_2px_12px_rgb(0_0_0/0.6)] sm:text-4xl md:text-6xl">Yehuanna Law Office</h1>
        <div className="mx-auto mt-4 h-0.5 w-20 bg-accent" />
        <p className="mx-auto mt-5 max-w-3xl text-base font-medium leading-relaxed [text-shadow:0_1px_6px_rgb(0_0_0/0.6)] sm:text-xl md:mt-6 md:text-2xl">Full-service law office based in Addis Ababa, Ethiopia, providing comprehensive legal representation, advisory, and consultancy services to individuals, businesses, investors, and organizations.</p>
        <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded bg-accent px-7 py-3.5 font-semibold tracking-widest text-accent-foreground shadow-lg transition hover:-translate-y-0.5 hover:opacity-90 md:px-9 md:py-4">
          About Us <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
      <button aria-label="Previous slide" onClick={() => go(-1)} className="absolute left-1 top-1/2 -translate-y-1/2 p-2 hover:text-accent md:left-4"><ChevronLeft className="h-7 w-7 md:h-9 md:w-9" /></button>
      <button aria-label="Next slide" onClick={() => go(1)} className="absolute right-1 top-1/2 -translate-y-1/2 p-2 hover:text-accent md:right-4"><ChevronRight className="h-7 w-7 md:h-9 md:w-9" /></button>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, n) => (
          <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-3 w-3 rounded-full ${n === i ? "bg-accent" : "bg-primary-foreground/60"}`} />
        ))}
      </div>
    </section>
  );
}
