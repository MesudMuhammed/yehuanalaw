const images = import.meta.glob("@/assets/practice/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

export function practiceImage(slug: string): string | undefined {
  const key = Object.keys(images).find((k) => k.endsWith(`/${slug}.jpg`));
  return key ? images[key] : undefined;
}

export type PracticeDetail = { tagline: string; overview: string[]; clients: string[]; why: string };

export const PRACTICE_DETAILS: Record<string, PracticeDetail> = {
  "banking-and-insurance-law": {
    tagline: "Clear guidance in a closely regulated sector.",
    overview: [
      "Ethiopia's financial sector is changing quickly, with new directives from the National Bank of Ethiopia and a gradual opening to foreign participation. Banks, microfinance institutions and insurers need advisers who follow these changes closely.",
      "We advise on licensing, capital and compliance requirements, prepare loan, security and policy documentation, and represent clients in claims and coverage disputes before courts and arbitral tribunals.",
    ],
    clients: ["Commercial banks and microfinance institutions", "Insurance companies and brokers", "Corporate borrowers and lenders", "Policyholders with disputed claims"],
    why: "We pair regulatory knowledge with practical drafting, so your documents hold up when they are tested.",
  },
  "corporate-and-commercial-law": {
    tagline: "Legal structure that supports growth.",
    overview: [
      "From the first registration to complex restructuring, every stage of a company's life raises legal questions under the Ethiopian Commercial Code and investment rules.",
      "We help founders and established companies choose the right structure, draft shareholder and partnership agreements, set up sound governance and negotiate the commercial contracts that keep business moving.",
    ],
    clients: ["Startups and growing SMEs", "Established local companies", "Foreign-owned subsidiaries and branches", "Shareholders and boards"],
    why: "We focus on commercial outcomes, not only legal form, and explain risks in plain language.",
  },
  "litigation-and-dispute-resolution": {
    tagline: "Firm representation when disputes arise.",
    overview: [
      "When a dispute cannot be settled, careful preparation and clear advocacy make the difference. Our office near the Federal Courts lets us manage filings and hearings efficiently.",
      "We represent clients in civil, commercial, labour and administrative matters at every court level, and in arbitration and mediation where a faster, private route is better.",
    ],
    clients: ["Businesses in commercial disputes", "Individuals in civil claims", "Parties to arbitration agreements", "Judgment creditors seeking enforcement"],
    why: "We assess the strength of your case honestly at the outset and look for the most efficient path to resolution.",
  },
  "intellectual-property-law": {
    tagline: "Protect the names and ideas that set you apart.",
    overview: [
      "Brands, creative works and inventions are often a company's most valuable assets. Registering and defending them early prevents costly problems later.",
      "We conduct trademark searches, handle registration with the Ethiopian Intellectual Property Authority, advise on copyright and patents, and take action against infringement.",
    ],
    clients: ["Local and international brand owners", "Creative professionals and publishers", "Technology companies and inventors", "Franchisors and licensees"],
    why: "We build a protection plan around how you actually use your brand and work.",
  },
  "family-law": {
    tagline: "Discreet support for life's most personal matters.",
    overview: [
      "Family matters call for sensitivity as much as legal skill. We handle every case with confidentiality and respect for everyone involved.",
      "We advise on marriage and divorce under the Revised Family Code, division of common property, child custody and maintenance, adoption, and wills and succession.",
    ],
    clients: ["Spouses considering separation or divorce", "Parents in custody matters", "Families planning succession", "Adoptive parents"],
    why: "We aim for fair, lasting arrangements and protect the interests of children first.",
  },
  "employment-law": {
    tagline: "Workplace rules that are fair and compliant.",
    overview: [
      "Ethiopia's Labour Proclamation sets detailed rules on contracts, working conditions, discipline and termination. Mistakes can lead to reinstatement orders and compensation claims.",
      "We draft employment contracts and internal policies, guide employers through disciplinary and termination processes, and represent employers and employees in labour disputes.",
    ],
    clients: ["Employers and HR departments", "Foreign companies hiring locally", "Senior executives", "Employees with workplace claims"],
    why: "We help prevent disputes through clear policies and handle them firmly when they arise.",
  },
  "immigration-law": {
    tagline: "Smooth entry and stay in Ethiopia.",
    overview: [
      "Bringing expatriate staff or relocating to Ethiopia involves visas, work permits and residence permits from several authorities.",
      "We prepare applications, coordinate with the relevant offices and keep companies compliant as permits are renewed or roles change.",
    ],
    clients: ["Companies employing expatriates", "Investors and business visitors", "Foreign nationals relocating to Ethiopia", "International organizations"],
    why: "We know the documentation each authority expects, which reduces delays and rejections.",
  },
  "real-estate-law": {
    tagline: "Secure property transactions in Addis Ababa and beyond.",
    overview: [
      "Real estate transactions in Ethiopia involve land lease rights, title registration and, increasingly, new rules on foreign ownership of residential property.",
      "We verify title, draft and review sale and lease agreements, guide registration and represent clients in property disputes.",
    ],
    clients: ["Home buyers and sellers", "Developers and investors", "Landlords and tenants", "Diaspora and foreign buyers"],
    why: "We check the details before you sign, which is where most property problems are prevented.",
  },
  "foreign-direct-investment-company-registration": {
    tagline: "Your partner for entering the Ethiopian market.",
    overview: [
      "Ethiopia offers significant opportunities for foreign investors, with recent reforms opening new sectors. Entering the market still requires careful planning around permits, capital and sector restrictions.",
      "We guide investors from the first feasibility questions through investment permits, company or branch registration, incentive applications and ongoing compliance.",
    ],
    clients: ["Foreign investors and multinationals", "Joint venture partners", "Diaspora investors", "Representative and branch offices"],
    why: "We manage the full process end to end so you can focus on building your business.",
  },
  "tax-law": {
    tagline: "Confident tax planning and strong representation.",
    overview: [
      "Tax rules on income, VAT, excise and withholding change regularly, and audits by the Ministry of Revenues can be demanding.",
      "We advise on tax-efficient structures and compliance, support clients through audits and represent them in objections and appeals.",
    ],
    clients: ["Companies and their finance teams", "Foreign investors", "Individuals with complex income", "Taxpayers facing assessments"],
    why: "We combine legal analysis with an understanding of how assessments are made in practice.",
  },
  "construction-law": {
    tagline: "Protecting projects from contract to completion.",
    overview: [
      "Construction projects bring together owners, contractors, consultants and suppliers, and disputes over delay, variation and payment are common.",
      "We draft and review construction and procurement contracts, advise during tenders and project execution, and represent clients in claims and arbitration.",
    ],
    clients: ["Project owners and developers", "Contractors and subcontractors", "Consulting engineers", "Public procurement participants"],
    why: "We help structure contracts that allocate risk clearly, reducing disputes before they start.",
  },
  "ngos-and-charity-law": {
    tagline: "Helping civil society organizations operate with confidence.",
    overview: [
      "Charities and civil society organizations in Ethiopia must register with the Authority for Civil Society Organizations and meet ongoing governance and reporting duties.",
      "We support registration, draft bylaws and governance documents, advise on regulatory reporting and guide restructuring or dissolution when needed.",
    ],
    clients: ["Local charities and associations", "International NGOs", "Foundations and donors", "Faith-based and community organizations"],
    why: "We understand the mission-driven nature of your work and keep compliance simple.",
  },
  "due-diligence": {
    tagline: "Know exactly what you are getting into.",
    overview: [
      "Before an acquisition, investment or major contract, a careful legal review reveals risks that are not visible on the surface.",
      "We examine corporate records, licenses, contracts, property titles, litigation history and regulatory status, and deliver a clear report with practical recommendations.",
    ],
    clients: ["Investors and acquirers", "Lenders and financial institutions", "Joint venture partners", "Companies entering major contracts"],
    why: "Our reports highlight what matters for your decision, not just a list of documents.",
  },
  "dissolution-and-bankruptcy-law": {
    tagline: "Orderly solutions in difficult times.",
    overview: [
      "Closing a business or dealing with financial distress requires a careful process to protect directors, shareholders and creditors.",
      "We guide voluntary dissolution and liquidation, advise on bankruptcy and insolvency options, and represent creditors in pursuing their claims.",
    ],
    clients: ["Companies winding up operations", "Directors and shareholders", "Creditors and lenders", "Liquidators"],
    why: "We handle sensitive situations calmly and keep the process compliant at each step.",
  },
};
