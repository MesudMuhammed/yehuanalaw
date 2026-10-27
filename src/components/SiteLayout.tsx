import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Home, Mail, MapPin, Menu, MessageCircle, Phone, Send, X } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaTiktok, FaYoutube, FaInstagram, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn, color: "#0a66c2" },
  { label: "Facebook", href: "https://www.facebook.com/", Icon: FaFacebookF, color: "#1877f2" },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: FaTiktok, color: "#ee1d52" },
  { label: "YouTube", href: "https://www.youtube.com/", Icon: FaYoutube, color: "#ff0000" },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: FaInstagram, color: "#e4405f" },
  { label: "WhatsApp", href: "https://wa.me/251920302280", Icon: FaWhatsapp, color: "#25d366" },
  { label: "Telegram", href: "https://t.me/+251920302280", Icon: FaTelegramPlane, color: "#229ed9" },
];
import { PRACTICE_AREAS } from "@/lib/site";

const DROPDOWN = [...PRACTICE_AREAS].sort((a, b) => a.title.localeCompare(b.title));

const FOOTER_AREAS = [
  "Banking and Insurance Law", "Construction Law", "Corporate and Commercial Law", "Dissolution and Bankruptcy Law",
  "Due Diligence", "Employment Law", "Family Law", "Foreign Direct Investment & Company Registration",
  "Immigration Law", "Intellectual Property Law", "Litigation and Dispute Resolution", "NGOs and Charity Law",
  "Real Estate Law", "Tax Law",
];
import logo from "@/assets/yehuanna-logo.png.asset.json";
import headerImg from "@/assets/page-header.jpg.asset.json";
import { useEffect, useState, type ReactNode } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/site";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/practice-areas", label: "Practice Areas" },
  { to: "/legal-updates", label: "Legal Updates" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <div className="bg-primary text-primary-foreground text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-1 px-4 py-1.5 text-xs sm:py-2 sm:text-sm">
          <a href={PHONE_HREF} className="flex items-center gap-2 font-semibold underline hover:text-accent"><Phone className="h-4 w-4 text-accent" />{PHONE}</a>
          {EMAIL && <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 font-semibold underline hover:text-accent"><Mail className="h-4 w-4 text-accent" />{EMAIL}</a>}
        </div>
      </div>
      <header className={`sticky top-0 z-40 bg-background transition-shadow duration-500 ${scrolled ? "shadow-lg" : "shadow-md"}`}>
        <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-500 ease-in-out ${scrolled ? "py-1" : "py-3"}`}>
          <Link to="/" className="block min-w-0 max-w-full"><img src={logo.url} alt="Yehuanna Law Office logo" width={1920} height={441} fetchPriority="high" className={`h-auto max-w-full transition-all duration-500 ease-in-out ${scrolled ? "w-[150px] md:w-[190px]" : "w-[200px] md:w-[286px]"}`} /></Link>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} className="grid h-11 w-11 shrink-0 place-items-center rounded text-primary hover:text-accent lg:hidden">
            {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
          <nav className={`hidden items-center gap-5 font-semibold text-primary transition-all duration-500 lg:flex ${scrolled ? "text-[15px]" : "text-base"}`}>
            {NAV.map((n) =>
              n.to === "/practice-areas" ? (
                <div key={n.to} className="group relative">
                  <Link to={n.to} className="flex items-center gap-1 border-b-2 border-transparent py-1 hover:text-accent group-hover:text-accent" activeProps={{ className: "border-accent" }}>
                    {n.label} <ChevronDown className="h-4 w-4" />
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 w-[390px] pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="border-t-2 border-accent bg-background shadow-xl">
                      {DROPDOWN.map((p) => (
                        <li key={p.slug} className="border-b last:border-b-0">
                          <Link to="/practice-areas/$slug" params={{ slug: p.slug }} className="block px-4 py-2 text-primary hover:bg-secondary hover:text-accent">
                            › {p.title.replace(/ & (?!Company)/, " and ")}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="border-b-2 border-transparent py-1 hover:text-accent" activeProps={{ className: "border-accent" }}>
                  {n.label}
                </Link>
              ),
            )}
          </nav>
        </div>
        {menuOpen && (
          <nav className="max-h-[75vh] overflow-y-auto border-t-2 border-accent bg-background shadow-xl lg:hidden">
            <ul className="mx-auto max-w-6xl px-4 py-2 font-semibold text-primary">
              {NAV.map((n) => (
                <li key={n.to} className="border-b last:border-b-0">
                  <Link to={n.to} onClick={() => setMenuOpen(false)} activeOptions={{ exact: n.to === "/" }} className="block py-3.5 text-lg hover:text-accent" activeProps={{ className: "text-accent" }}>{n.label}</Link>
                  {n.to === "/practice-areas" && (
                    <ul className="pb-3 pl-4 text-[15px] font-medium">
                      {DROPDOWN.map((p) => (
                        <li key={p.slug}><Link to="/practice-areas/$slug" params={{ slug: p.slug }} onClick={() => setMenuOpen(false)} className="block py-2 text-foreground/80 hover:text-accent">› {p.title}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <ScrollReveal />
      <footer className="bg-navy-gradient text-[13px] text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pr-16 py-9 md:grid-cols-[1fr_2fr_1fr] xl:pr-4">
          <div>
            <p className="font-display text-xl font-bold text-accent">About Us</p>
            <p className="mt-2.5 leading-relaxed">Yehuanna Law Office is a professional law office in Addis Ababa, Ethiopia, providing trusted legal services in corporate, commercial, litigation, and advisory matters.</p>


          </div>
          <div>
            <p className="text-center font-display text-xl font-bold text-accent">Practice Areas</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5">
              {FOOTER_AREAS.map((a) => (
                <li key={a}><Link to="/practice-areas" className="hover:text-accent"><span className="text-accent">›</span> {a}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-accent">Contact Info</p>
            <div className="mt-3 space-y-4">
              <div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-deep"><Phone className="h-4 w-4 text-accent" /></span><div><p className="font-semibold">Phone Number</p><a href={PHONE_HREF} className="block underline">{PHONE}</a></div></div>
              {EMAIL && <div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-deep"><Mail className="h-4 w-4 text-accent" /></span><div><p className="font-semibold">E-mail</p><a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></div></div>}
              <div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-deep"><MapPin className="h-4 w-4 text-accent" /></span><div><p className="font-semibold">Address</p><p>Sengatera Traders Shopping Mall, Addis Ababa, Ethiopia</p></div></div>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl gap-3 border-t border-primary-foreground/30 px-4 py-3.5 text-center text-xs md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8">
          <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
            {SOCIALS.map(({ label, href, Icon, color }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} style={{ backgroundColor: color }} className="grid h-7 w-7 place-items-center rounded-full text-primary-foreground transition-transform hover:scale-110">
                  <Icon className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="whitespace-nowrap">Copyright © {new Date().getFullYear()} Yehuanna Law Office</p>
          <span className="hidden md:block" aria-hidden="true" />
        </div>
      </footer>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a href="https://t.me/+251920302280" target="_blank" rel="noreferrer" aria-label="Telegram" className="grid h-12 w-12 place-items-center rounded-full bg-telegram text-primary-foreground shadow-lg hover:opacity-90"><Send className="h-5 w-5" /></a>
        <a href="https://wa.me/251920302280" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lg hover:opacity-90"><MessageCircle className="h-5 w-5" /></a>
        <a href={PHONE_HREF} aria-label="Call" className="grid h-12 w-12 place-items-center rounded-full bg-call text-primary-foreground shadow-lg hover:opacity-90"><Phone className="h-5 w-5" /></a>
      </div>
    </div>
  );
}

export function PageHeader({ title }: { eyebrow?: string; title: string }) {
  return (
    <section className="relative isolate overflow-hidden py-24 text-center text-primary-foreground">
      <img src={headerImg.url} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-primary/70" />
      <h1 className="px-4 font-display text-4xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-4 flex items-center justify-center gap-2 text-sm">
        <Link to="/" className="flex items-center gap-1 font-semibold text-accent"><Home className="h-4 w-4" />Home</Link>
        <ChevronRight className="h-4 w-4" /> {title}
      </p>
    </section>
  );
}
