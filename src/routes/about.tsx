import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/SiteLayout";
import { Testimonials, WhyUs } from "@/components/HomeSections";
import attorney from "@/assets/attorney-portrait-full.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Yehuanna Law Office" },
      { name: "description", content: "Yehuanna Law Office is a full-service law office in Addis Ababa, Ethiopia, located near the Federal Courts." },
      { property: "og:title", content: "About Us | Yehuanna Law Office" },
      { property: "og:description", content: "Full-service law office in Addis Ababa, Ethiopia, serving local and international clients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="About Us" />
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-8 md:grid-cols-[340px_1fr]">
        <img src={attorney.url} alt="Lawyer in an Addis Ababa office" className="reveal w-full" />
        <div className="space-y-5 text-justify text-[17px] leading-loose text-foreground/80">
          <p>Yehuanna Law Office is a full-service law office based in Addis Ababa, Ethiopia, providing comprehensive legal representation, advisory, and consultancy services to individuals, businesses, investors, and organizations. The firm is built on a foundation of professionalism, integrity, and a deep understanding of Ethiopian laws and regulatory frameworks.</p>
          <p>Yehuanna Law Office operates with a client-focused approach, recognizing that legal challenges often involve significant financial, operational, and personal consequences. Our law firm prioritizes clear communication, strategic legal analysis, and practical solutions tailored to each client's specific needs. Whether advising on complex commercial transactions, regulatory compliance, or dispute resolution, our attorneys work diligently to protect clients' interests while minimizing legal risk.</p>
          <p>Strategically located near the Federal Courts of Ethiopia, Yehuanna Law Office is well positioned to efficiently manage litigation and court-related matters. The firm serves both local and international clients, offering reliable legal guidance across a wide range of sectors. Through consistent quality service, confidentiality, and ethical practice, Yehuanna Law Office has established itself as a trusted legal partner in Addis Ababa and across Ethiopia.</p>
        </div>
      </section>
      <WhyUs />
      <Testimonials />
    </>
  );
}
