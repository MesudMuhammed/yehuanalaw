import economy from "@/assets/update-economy.webp.asset.json";
import property from "@/assets/update-property.webp.asset.json";
import rent from "@/assets/update-rent.webp.asset.json";
export const PHONE = "+251 920 30 2280";
export const PHONE_HREF = "tel:+251920302280";

export const EMAIL: string = "yehuannalawoffice@gmail.com";

export type PracticeArea = { slug: string; title: string; text: string; services: string[] };

export const PRACTICE_AREAS: PracticeArea[] = [
  { slug: "banking-and-insurance-law", title: "Banking & Insurance Law", text: "Regulatory guidance, contract drafting and dispute handling for banks, insurers and their customers.", services: ["Regulatory and licensing advice", "Loan, security and policy documents", "Claims and coverage disputes", "Compliance reviews"] },
  { slug: "corporate-and-commercial-law", title: "Corporate & Commercial Law", text: "Company formation, governance, commercial contracts and transactions for startups through established firms.", services: ["Business registration and licensing", "Shareholder and partnership agreements", "Mergers, acquisitions and restructuring", "Commercial contract drafting"] },
  { slug: "litigation-and-dispute-resolution", title: "Litigation & Dispute Resolution", text: "Representation in civil, commercial and administrative cases, plus arbitration and mediation.", services: ["Court representation at all levels", "Arbitration proceedings", "Mediation and negotiated settlements", "Enforcement of judgments"] },
  { slug: "intellectual-property-law", title: "Intellectual Property", text: "Protection and enforcement of trademarks, copyrights and patents, including infringement disputes.", services: ["Trademark search and registration", "Copyright protection", "Patent filings", "Infringement actions"] },
  { slug: "family-law", title: "Family Law", text: "Discreet, careful support on marriage, divorce, custody and succession matters.", services: ["Divorce and property division", "Child custody and support", "Adoption", "Wills and inheritance"] },
  { slug: "employment-law", title: "Employment Law", text: "Employment contracts, HR compliance and disciplinary processes for employers and employees.", services: ["Employment contracts and policies", "Labour law compliance", "Disciplinary and termination procedures", "Labour dispute representation"] },
  { slug: "immigration-law", title: "Immigration Law", text: "Visas, work permits and residence permits for individuals and companies.", services: ["Business and work visas", "Work permits for expatriates", "Residence permits", "Immigration compliance"] },
  { slug: "real-estate-law", title: "Real Estate Law", text: "Property purchases, leases, title checks and real estate disputes across Addis Ababa.", services: ["Sale and purchase transactions", "Lease agreements", "Title verification", "Property litigation"] },
  { slug: "foreign-direct-investment-company-registration", title: "Foreign Direct Investment & Company Registration", text: "End-to-end support for foreign investors setting up and operating in Ethiopia.", services: ["Investment permits", "Company and branch registration", "Investment incentive applications", "Ongoing regulatory support"] },
  { slug: "tax-law", title: "Tax Law", text: "Tax planning, compliance and representation in disputes with tax authorities.", services: ["Tax advisory and planning", "VAT and income tax compliance", "Tax audits", "Objections and appeals"] },
  { slug: "construction-law", title: "Construction Law", text: "Contracts, claims and disputes for owners, contractors and consultants.", services: ["Construction contract drafting", "Procurement and tender advice", "Delay and payment claims", "Construction arbitration"] },
  { slug: "ngos-and-charity-law", title: "NGOs & Charity Law", text: "Registration, governance and compliance for charities and civil society organizations.", services: ["Registration with the authority", "Bylaws and governance", "Regulatory reporting", "Restructuring and dissolution"] },
  { slug: "due-diligence", title: "Due Diligence", text: "Thorough legal checks before investments, acquisitions and major contracts.", services: ["Corporate due diligence", "Property and title checks", "Regulatory and licensing review", "Risk reports"] },
  { slug: "dissolution-and-bankruptcy-law", title: "Dissolution & Bankruptcy Law", text: "Guidance on winding up companies, insolvency and creditor matters.", services: ["Voluntary dissolution", "Liquidation proceedings", "Bankruptcy and insolvency advice", "Creditor claims"] },
];

export const STRENGTHS = [
  { title: "Deep Understanding of Ethiopian Law", text: "Our law office operates with a strong command of Ethiopian legal and regulatory frameworks, ensuring accurate and reliable legal guidance." },
  { title: "Client-Focused Legal Solutions", text: "We take time to understand each client's objectives and challenges, delivering practical and tailored legal strategies." },
  { title: "Strategic Location Near Federal Courts", text: "Being based near Ethiopia's Federal Courts allows us to efficiently manage litigation and court-related matters." },
  { title: "Local & International Client Experience", text: "Our attorneys serve both Ethiopian and international clients, bridging local law with global business expectations." },
];

export const TEAM = [
  { name: "Million Alemu", role: "Principal Lawyer & Founding Partner" },
  { name: "Tsion Ewnetu", role: "Partner & Deputy Managing Director" },
];

export type Update = { slug: string; title: string; date: string; summary: string; image: string; body: string[] };

export const UPDATES: Update[] = [
  {
    slug: "navigating-ethiopias-market-driven-economy",
    image: economy.url,
    title: "Navigating Ethiopia's Market-Driven Economy",
    date: "Apr 5, 2026",
    summary: "Yehuanna Law Office, a premier law firm in Ethiopia and a top-tier law office in Addis Ababa, provides expert legal advisory on Ethiopia’s evolving foreign exchange framework under Directive No. FXD/04/2026, issued by the National Bank of...",
    body: [
      "Ethiopia has been opening more sectors to private and foreign participation. For businesses, this brings new opportunities and new regulatory questions.",
      "Companies planning to enter or expand should review licensing rules, foreign exchange requirements and sector-specific restrictions before committing capital.",
      "Our team can help you assess the rules that apply to your sector and plan a compliant entry.",
    ],
  },
  {
    slug: "foreign-residential-property-ownership-in-ethiopia",
    image: property.url,
    title: "Foreign Residential Property Ownership in Ethiopia",
    date: "Apr 3, 2026",
    summary: "Yehuanna Law Office, a premier law firm in Ethiopia and a top-tier law office in Addis Ababa, provides expert legal guidance on Ethiopia’s landmark reform under Proclamation No. 1388/2025, now allowing foreign nationals to legally own...",
    body: [
      "Recent legal changes have created paths for some foreign nationals to own residential property in Ethiopia, subject to conditions.",
      "Buyers should confirm eligibility, verify title and understand registration steps before signing any agreement.",
      "We advise on eligibility, transaction documents and registration to make the process secure.",
    ],
  },
  {
    slug: "residential-rent-proclamation",
    image: rent.url,
    title: "በአዲሱ የመኖሪያ ቤት ኪራይ አዋጅ አከራይ ዋጋ መጨመር ፣ ውሉን ማቋረጥ የሚችለው በምን አግባብ ነው?",
    date: "Feb 15, 2025",
    summary: "በ2016 በሕዝብ ተወካዮች ም/ቤት ከወጡ አዋጆች አንዱ የመኖሪያ ቤት ኪራይ ቁጥጥር እና አስተዳደር አዋጅ ቁጥር 1320 መሆኑ ይታወቃል፡፡ ይህ አዋጅ ዋነኛ አላማው የመኖሪያ ቤት ኪራይ ዋጋ ከጊዜ ወደጊዜ እየናረ እና በዜጎች ኑሮ ላይ ከፍተኛ ጫና እየፈጠረ በመሆኑ...",
    body: [
      "The new residential rent proclamation sets rules on how and when landlords may increase rent or end a lease.",
      "Both landlords and tenants should check that their agreements are registered and that any changes follow the required notice and procedure.",
      "Contact us if you need help reviewing a lease or responding to a notice.",
    ],
  },
];
