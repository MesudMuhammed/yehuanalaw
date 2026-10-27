import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/SiteLayout";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/site";
import { contactSchema, submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Yehuanna Law Office" },
      { name: "description", content: "Contact Yehuanna Law Office at Sengatera Traders Shopping Mall, Addis Ababa, to arrange a consultation." },
      { property: "og:title", content: "Contact Us | Yehuanna Law Office" },
      { property: "og:description", content: "Arrange a legal consultation with our Addis Ababa law office." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const MAP = "https://maps.google.com/maps?q=Sengatera+Traders+Union+s.c+%409.0148051,38.7479487&z=17&output=embed";
const input = "w-full border-2 border-foreground/80 bg-background px-3 py-2 text-[17px] outline-none focus:border-accent";

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) { setError(parsed.error.issues[0]!.message); return; }
    setStatus("sending");
    try {
      await submitContact({ data: raw });
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const cards = [
    { icon: Phone, title: "Mobile Phone", lines: [[PHONE, PHONE_HREF]] },
    ...(EMAIL ? [{ icon: Mail, title: "Email", lines: [[EMAIL, `mailto:${EMAIL}`]] }] : []),
    { icon: MapPin, title: "Location", lines: [["Sengatera Traders Shopping Mall, Addis Ababa, Ethiopia", ""]] },
  ];

  return (
    <>
      <PageHeader title="Contact Us" />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-2">
        {cards.map(({ icon: Icon, title, lines }) => (
          <div key={title} className="reveal rounded-3xl border bg-card p-6 text-center shadow-sm">
            <Icon className="mx-auto h-11 w-11 fill-accent text-accent [&>circle]:fill-card" />
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary">{title}</h2>
            <div className="mt-3 space-y-1 text-lg">
              {lines.map(([t, h]) => h ? <a key={t} href={h} className="block break-words hover:text-accent">{t}</a> : <p key={t} className="mx-auto max-w-xs">{t}</p>)}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-muted py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal rounded-[3rem] border bg-card px-6 py-12 md:px-10">
            <h2 className="text-center font-display text-2xl font-bold text-primary">Are you in need of legal advice or representation? Contact us to arrange a consultation or to ask questions you may have.</h2>
            {status === "sent" ? (
              <p className="mt-8 text-center text-lg font-semibold text-primary">Thank you — your inquiry has been sent. We will get back to you soon.</p>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 space-y-3" noValidate>
                <input name="full_name" placeholder="Full Name" maxLength={100} className={input} />
                <input name="phone" type="tel" placeholder="Phone" maxLength={30} className={input} />
                <input name="email" type="email" placeholder="Email" maxLength={255} className={input} />
                <textarea name="message" placeholder="Your message" rows={3} maxLength={2000} className={input} />
                <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                {error && <p className="text-destructive">{error}</p>}
                <button disabled={status === "sending"} className="w-full border-2 border-accent bg-accent py-3 text-lg font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60">
                  {status === "sending" ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <iframe src={MAP} title="Yehuanna Law Office location" className="h-[500px] w-full border-0" loading="lazy" />
      </section>
    </>
  );
}
