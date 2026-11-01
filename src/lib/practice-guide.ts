export type PracticeGuide = {
  tagline: string;
  intro: string;
  services: { title: string; text: string }[];
  clients: string[];
  approach: string;
  faqs: { q: string; a: string }[];
  seoTitle: string;
  metaDescription: string;
};

// Content from the office's "13 Practice Areas Content Guide" (Oct 2026). Tax Law is not in the guide.
export const PRACTICE_GUIDE: Record<string, PracticeGuide> = {
  "banking-and-insurance-law": {
    "tagline": "Legal clarity for financial transactions, regulatory obligations and insurance disputes.",
    "intro": "Financial relationships depend on clear agreements, sound documentation and an accurate understanding of applicable regulation. Yehuanna Law Office advises financial institutions, businesses, lenders, borrowers and policyholders on banking and insurance matters in Ethiopia. We help clients assess legal obligations, structure and review documents, and respond to disputes affecting their financial or commercial interests.",
    "services": [
      {
        "title": "Banking regulation and licensing",
        "text": "Advice on applicable banking laws, National Bank of Ethiopia requirements, licensing questions and regulatory documentation. We help clients identify the rules relevant to a proposed activity and understand the legal steps that may be required."
      },
      {
        "title": "Loan, credit and security documentation",
        "text": "Drafting, review and interpretation of loan and credit agreements, guarantees, security documents and related financing instruments. We focus on repayment terms, conditions precedent, default provisions, enforcement rights and the allocation of contractual risk."
      },
      {
        "title": "Insurance policies and claims",
        "text": "Review of policy wording, coverage conditions, exclusions, claim documentation and insurer or policyholder obligations. We assist clients in assessing disputed claims and identifying appropriate contractual and legal responses."
      },
      {
        "title": "Financial compliance and disputes",
        "text": "Legal review of financial-sector procedures and contractual arrangements, together with advice on negotiation, claims, recovery and formal dispute resolution where appropriate."
      }
    ],
    "clients": [
      " Banks and other regulated financial institutions",
      " Microfinance institutions and financial-service businesses",
      " Corporate borrowers, lenders and investors",
      " Insurance companies, brokers, policyholders and insured businesses"
    ],
    "approach": "Our work connects legal analysis with the documents and commercial realities that shape financial matters. We aim to explain obligations clearly, identify material risks early and help clients choose a proportionate course of action.",
    "faqs": [
      {
        "q": "Can a lawyer review a loan agreement before it is signed?",
        "a": "Yes. A review can examine repayment obligations, interest and fees, security, guarantees, default events, remedies and other material terms so the client understands the commitment being considered."
      },
      {
        "q": "What should I do if an insurance claim is rejected or delayed?",
        "a": "Keep the policy, claim form, correspondence, evidence of loss and the insurer’s stated reasons. A legal assessment can clarify the policy wording, applicable procedures and available next steps."
      },
      {
        "q": "Can you advise on banking regulatory requirements?",
        "a": "Advice can be provided on the requirements relevant to the client's proposed activity or circumstances. The applicable regulator, current directives and the precise nature of the activity must be checked for each matter."
      }
    ],
    "seoTitle": "Banking & Insurance Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Legal advice on banking regulation, loan and security agreements, insurance claims, financial compliance and disputes in Ethiopia."
  },
  "construction-law": {
    "tagline": "Legal support for construction projects, contracts and project disputes.",
    "intro": "Construction projects bring together owners, contractors, consultants, suppliers, financiers and public authorities. Their success depends not only on technical delivery but also on clear contractual responsibilities, disciplined project administration and timely management of disputes. Yehuanna Law Office advises clients on the legal aspects of construction projects in Ethiopia, from contract preparation and negotiation to claims and dispute resolution.",
    "services": [
      {
        "title": "Construction contract drafting and review",
        "text": "Preparation and review of construction, consultancy, subcontracting, supply and project-management agreements. We examine scope, payment, variations, extensions of time, defects, warranties, insurance, termination and dispute clauses."
      },
      {
        "title": "Project advice and contract administration",
        "text": "Legal guidance on notices, approvals, payment applications, change orders, delay events, performance obligations and records. We help clients understand the contractual steps that should be taken as project circumstances change."
      },
      {
        "title": "Claims, delay and defects",
        "text": "Assessment of claims involving late completion, additional costs, non-payment, defective work, suspension, termination and other project-performance issues. Advice is grounded in the contract, project records and applicable law."
      },
      {
        "title": "Construction disputes",
        "text": "Representation and legal support in negotiations, mediation, arbitration or court proceedings, as appropriate to the contract and dispute. We help clients assess evidence, remedies, procedural requirements and commercial options."
      }
    ],
    "clients": [
      " Project owners, developers and employers",
      " Main contractors and subcontractors",
      " Engineering, architecture and project-management consultants",
      " Construction suppliers, investors and public or private project participants"
    ],
    "approach": "Construction disputes are often document-intensive and commercially consequential. We focus on the contract, project chronology, notices and supporting records so that advice is practical, evidence-led and aligned with the client's project objectives.",
    "faqs": [
      {
        "q": "Should a construction contract be reviewed before signing?",
        "a": "Yes. The contract should clearly address scope, price, payment milestones, variations, time, delay responsibility, defects, insurance, termination and dispute resolution."
      },
      {
        "q": "What documents matter in a construction claim?",
        "a": "The contract and amendments, drawings, specifications, programmes, site instructions, notices, payment records, meeting minutes, progress reports, photographs and expert assessments may all be relevant."
      },
      {
        "q": "Can construction disputes be resolved without going to court?",
        "a": "Depending on the contract and applicable law, parties may use negotiation, mediation or arbitration. The dispute clause and any mandatory procedural requirements should be reviewed before choosing a route."
      }
    ],
    "seoTitle": "Construction Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Construction legal services in Ethiopia covering project contracts, claims, delay, defects, payment disputes and dispute resolution."
  },
  "corporate-and-commercial-law": {
    "tagline": "Sound legal foundations for businesses, transactions and commercial relationships.",
    "intro": "Businesses need legal structures and commercial agreements that support growth while clarifying responsibility, authority and risk. Yehuanna Law Office advises entrepreneurs, shareholders, companies and commercial counterparties on business formation, governance, contracts and transactions in Ethiopia. We help clients make informed decisions at each stage of a business relationship, from establishment to expansion, restructuring and exit.",
    "services": [
      {
        "title": "Business formation and structuring",
        "text": "Advice on selecting and establishing an appropriate business form, preparing constitutional documents and addressing registration and licensing requirements. The right structure depends on ownership, business activity, capital, governance and regulatory considerations."
      },
      {
        "title": "Corporate governance and shareholder matters",
        "text": "Preparation and review of articles, shareholder arrangements, board and shareholder resolutions, delegated authority and governance procedures. We assist with questions involving directors, shareholder rights, decision-making and corporate records."
      },
      {
        "title": "Commercial contracts",
        "text": "Drafting, review and negotiation of supply, distribution, agency, service, partnership, confidentiality, franchise and other business agreements. We focus on clear performance obligations, payment, liability, termination, confidentiality and dispute mechanisms."
      },
      {
        "title": "Transactions and ongoing legal support",
        "text": "Legal support for business acquisitions, investments, reorganisations, commercial negotiations and day-to-day legal questions. Where appropriate, we coordinate contract review, due diligence and regulatory analysis."
      }
    ],
    "clients": [
      " Start-ups, entrepreneurs and founders",
      " Private companies, shareholders and directors",
      " Local and foreign investors",
      " Suppliers, distributors, service providers and commercial partners"
    ],
    "approach": "Effective business advice must be legally sound and commercially workable. We seek to understand the client's business model and objectives, then translate legal requirements into clear documents, governance arrangements and practical options.",
    "faqs": [
      {
        "q": "What should I consider before choosing a business structure?",
        "a": "Consider ownership, liability, capital, governance, tax and licensing implications, future investment plans and the activities the business intends to undertake."
      },
      {
        "q": "Why are shareholder agreements useful?",
        "a": "They can clarify governance, funding, transfers of shares, decision-making, deadlock, exits and dispute procedures. Their terms should be consistent with mandatory law and the company's constitutional documents."
      },
      {
        "q": "Can you review a commercial contract before I sign?",
        "a": "Yes. A review can identify unclear obligations, one-sided risk allocation, payment issues, liability exposure, termination rights and dispute provisions."
      }
    ],
    "seoTitle": "Corporate & Commercial Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Ethiopian corporate and commercial legal advice for business formation, governance, shareholder matters, contracts and transactions."
  },
  "dissolution-and-bankruptcy-law": {
    "tagline": "Careful legal guidance when a business faces financial distress, restructuring or closure.",
    "intro": "Financial distress can affect creditors, employees, shareholders, suppliers and the future of a business. Decisions made during this period may have significant legal and financial consequences. Yehuanna Law Office advises businesses and stakeholders on insolvency-related issues, restructuring options, creditor rights, business dissolution and winding-up processes under applicable Ethiopian law.",
    "services": [
      {
        "title": "Insolvency assessment and options",
        "text": "Review of the company's financial and legal position, relevant obligations, creditor exposure and available restructuring or insolvency pathways. Advice is tailored to the entity, its financial circumstances and the law applicable at the time."
      },
      {
        "title": "Business restructuring and negotiations",
        "text": "Legal support for discussions with creditors, revised payment arrangements, restructuring proposals and related documentation. We help clients evaluate the legal implications of proposed arrangements and document agreed terms."
      },
      {
        "title": "Dissolution and winding-up",
        "text": "Advice on voluntary business closure, corporate approvals, statutory filings, treatment of liabilities, asset realisation and procedural requirements. The appropriate process depends on the entity type and whether it is solvent or insolvent."
      },
      {
        "title": "Creditor and stakeholder matters",
        "text": "Advice concerning claims, supporting documentation, security interests, priorities, guarantees and responses to insolvency or winding-up proceedings. We assist stakeholders in understanding their position and available procedural steps."
      }
    ],
    "clients": [
      " Companies experiencing financial difficulty",
      " Shareholders and company directors",
      " Creditors, lenders and suppliers",
      " Investors and stakeholders affected by restructuring or closure"
    ],
    "approach": "Distress situations require timely, disciplined decisions. We focus on understanding the company's obligations, preserving relevant records, identifying available legal procedures and helping clients avoid steps that could increase exposure.",
    "faqs": [
      {
        "q": "Is closing a company the same as bankruptcy?",
        "a": "No. Dissolution or winding-up concerns bringing an entity's legal existence or operations to an end through the applicable process. Insolvency concerns an inability to meet obligations and may involve distinct procedures and consequences."
      },
      {
        "q": "When should a business seek insolvency advice?",
        "a": "As soon as it identifies sustained cash-flow problems, missed payments, creditor enforcement, disputes over liabilities or difficulty meeting statutory obligations. Early advice may help clarify options and responsibilities."
      },
      {
        "q": "Can creditors take action against a distressed company?",
        "a": "Creditor rights and available enforcement steps depend on the debt, any security, applicable insolvency rules and whether proceedings or restrictions are in place. The documents and current legal position should be reviewed."
      }
    ],
    "seoTitle": "Dissolution & Bankruptcy Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Legal advice on business dissolution, insolvency, restructuring, creditor rights and winding-up matters in Ethiopia."
  },
  "due-diligence": {
    "tagline": "Know the legal position before you invest, acquire, partner or commit.",
    "intro": "A transaction is only as sound as the information on which it is based. Legal due diligence helps identify ownership questions, contractual restrictions, regulatory exposure, disputes, liabilities and other matters that may affect value or the decision to proceed. Yehuanna Law Office conducts focused legal reviews for investors, buyers, lenders, business owners and organisations considering significant transactions or relationships in Ethiopia.",
    "services": [
      {
        "title": "Corporate and ownership review",
        "text": "Review of incorporation and registration records, shareholding, constitutional documents, corporate approvals, ownership history and authority to enter the proposed transaction."
      },
      {
        "title": "Contract and liability review",
        "text": "Examination of material customer, supplier, lease, financing, employment, distribution and other agreements, including termination rights, change-of-control clauses, guarantees and contingent obligations."
      },
      {
        "title": "Regulatory, licensing and compliance review",
        "text": "Assessment of permits, licences, regulatory filings and sector-specific obligations relevant to the target business or transaction. The scope is tailored to the industry, activities and risk profile."
      },
      {
        "title": "Disputes, assets and findings report",
        "text": "Review of known litigation, claims, enforcement matters, key assets and available supporting records. Findings are organised by issue and risk, with practical questions and recommended follow-up actions."
      }
    ],
    "clients": [
      " Investors and prospective business purchasers",
      " Companies considering mergers, acquisitions or partnerships",
      " Lenders and financiers",
      " Business owners preparing for investment, sale or restructuring"
    ],
    "approach": "Useful due diligence is not simply a document inventory. It identifies what matters to the transaction, distinguishes material risks from routine issues and gives the client a clear basis for negotiation, further investigation or a decision not to proceed.",
    "faqs": [
      {
        "q": "When should due diligence be conducted?",
        "a": "Ideally before signing binding transaction documents or making an irreversible commitment. Some preliminary review can be undertaken earlier, with a fuller review during the agreed transaction process."
      },
      {
        "q": "Does due diligence guarantee that no hidden risks exist?",
        "a": "No. Findings depend on the agreed scope, documents and information made available, searches that can lawfully be conducted, and the accuracy of disclosures. A report should explain limitations and unresolved questions."
      },
      {
        "q": "Can due diligence be tailored to a specific transaction?",
        "a": "Yes. Scope can be adapted to the transaction's value, sector, structure, timeline and identified risks, including focused reviews of corporate, property, employment, regulatory or contractual matters."
      }
    ],
    "seoTitle": "Legal Due Diligence in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Legal due diligence in Ethiopia for investments, acquisitions and partnerships, including corporate, contract, regulatory and dispute reviews."
  },
  "employment-law": {
    "tagline": "Clear workplace policies, fair processes and practical employment-law advice.",
    "intro": "Employment relationships involve rights and responsibilities that affect both organisations and individuals. Clear contracts, consistent workplace procedures and lawful decision-making can reduce uncertainty and help prevent disputes. Yehuanna Law Office advises employers and employees on employment matters in Ethiopia, including employment agreements, workplace policies, termination, disciplinary processes and labour disputes.",
    "services": [
      {
        "title": "Employment contracts and workplace policies",
        "text": "Drafting and review of employment agreements, job terms, confidentiality provisions, workplace rules, leave arrangements and internal policies, with attention to applicable statutory requirements."
      },
      {
        "title": "Disciplinary action and termination",
        "text": "Advice on workplace investigations, warnings, disciplinary procedures, termination grounds, notice, final payments and documentation. We help clients assess procedural fairness and legal exposure before taking action."
      },
      {
        "title": "Employee rights and employer obligations",
        "text": "Advice on wages, working time, leave, occupational safety, workplace conduct, discrimination-related concerns and other rights and obligations under applicable labour law."
      },
      {
        "title": "Labour disputes and representation",
        "text": "Support in resolving individual and collective employment disputes through appropriate internal, administrative, negotiation or court procedures, depending on the nature of the matter."
      }
    ],
    "clients": [
      " Employers, companies and non-profit organisations",
      " Human resources teams and managers",
      " Employees and professionals",
      " Businesses managing restructuring or workforce changes"
    ],
    "approach": "Employment matters require attention to both legal rules and the facts of the workplace. We focus on clear documentation, fair and consistent procedures, early assessment of risk and practical solutions that respect the rights and obligations of the parties.",
    "faqs": [
      {
        "q": "Should every employee have a written employment agreement?",
        "a": "Written documentation is important for clarity and evidence. The form and required terms should be checked against the applicable law and the particular employment relationship."
      },
      {
        "q": "Can an employer terminate an employee immediately?",
        "a": "Termination depends on the legal grounds, facts, required procedure and any applicable notice or payment obligations. Employers should obtain advice before acting, especially where misconduct or disputed facts are involved."
      },
      {
        "q": "What should an employee do after receiving a termination letter?",
        "a": "Keep the employment agreement, termination notice, payslips, relevant correspondence and other records. Prompt advice is useful because labour claims may be subject to procedural requirements and limitation periods."
      }
    ],
    "seoTitle": "Employment Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Employment legal services in Ethiopia for contracts, workplace policies, termination, disciplinary procedures and labour disputes."
  },
  "family-law": {
    "tagline": "Sensitive, clear legal support for family relationships and personal matters.",
    "intro": "Family-law matters are deeply personal and can have lasting financial and emotional consequences. They require careful handling, clear advice and respect for the people involved. Yehuanna Law Office assists clients with family-related legal matters in Ethiopia, including marriage, divorce, child-related issues, maintenance, property questions and inheritance matters, subject to the law and jurisdiction applicable to each case.",
    "services": [
      {
        "title": "Marriage and marital property",
        "text": "Advice on legal questions arising from marriage, marital rights and obligations, property arrangements and the legal consequences of changes in family circumstances."
      },
      {
        "title": "Divorce and separation",
        "text": "Guidance on divorce procedures, related claims, documentation, financial issues and the legal steps available to parties. We help clients understand the process and prepare for decisions that may affect their future."
      },
      {
        "title": "Children, custody and maintenance",
        "text": "Advice and representation in matters concerning parental responsibility, custody, contact, child support and the welfare of children. The child's best interests and the applicable legal framework are central considerations."
      },
      {
        "title": "Inheritance and family property matters",
        "text": "Advice on succession, estate-related questions, family property disputes and the documentation or proceedings required to establish or protect relevant rights."
      }
    ],
    "clients": [
      " Spouses and individuals considering separation or divorce",
      " Parents dealing with custody, contact or maintenance questions",
      " Families addressing inheritance and estate matters",
      " Individuals seeking advice on marital or family property issues"
    ],
    "approach": "Family matters call for legal precision and a measured approach. We aim to explain the available procedures, help clients understand the implications of important decisions and handle sensitive information with discretion and professionalism.",
    "faqs": [
      {
        "q": "Which family law applies to my case in Ethiopia?",
        "a": "The applicable law and forum can depend on the parties, the nature of the relationship, the place and circumstances of the matter, and relevant federal or regional rules. A case-specific assessment is essential."
      },
      {
        "q": "How are child custody and support matters considered?",
        "a": "The applicable legal framework and the child's welfare are central. Relevant facts may include the child's needs, care arrangements and the circumstances of the parents."
      },
      {
        "q": "Can family disputes be settled by agreement?",
        "a": "Some issues may be resolved by agreement, subject to legal requirements and any necessary court approval. Agreements involving children or property should be reviewed carefully before they are finalised."
      }
    ],
    "seoTitle": "Family Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Family law advice in Ethiopia on marriage, divorce, child custody, maintenance, marital property and inheritance matters."
  },
  "foreign-direct-investment-company-registration": {
    "tagline": "A clearer route through investment structuring, approvals and business establishment.",
    "intro": "Entering the Ethiopian market requires careful planning of the proposed activity, investment structure, ownership, approvals and ongoing compliance. Yehuanna Law Office advises foreign investors, international businesses and local partners on legal aspects of investment and company establishment in Ethiopia. We help clients understand the regulatory pathway, prepare corporate documentation and coordinate the legal steps relevant to establishing or expanding a business.",
    "services": [
      {
        "title": "Investment eligibility and structuring",
        "text": "Preliminary legal assessment of the proposed business activity, investor status, ownership structure and applicable investment framework. Sector restrictions, conditions and approval requirements must be checked against current law and practice."
      },
      {
        "title": "Investment permits and approvals",
        "text": "Assistance with identifying and preparing documentation for relevant investment permits, approvals and registrations, and advising on the sequence of regulatory steps applicable to the proposed project."
      },
      {
        "title": "Company incorporation and registration",
        "text": "Preparation and review of incorporation documents, constitutional documents, shareholder arrangements and registration materials, together with guidance on commercial registration and business licensing requirements."
      },
      {
        "title": "Post-establishment legal support",
        "text": "Advice on corporate governance, changes in shareholding or capital, business expansion, contractual arrangements, renewals and ongoing regulatory obligations relevant to the enterprise."
      }
    ],
    "clients": [
      " Foreign investors and international companies",
      " Joint-venture partners and local businesses",
      " Entrepreneurs establishing investment projects",
      " Existing investors expanding or restructuring operations"
    ],
    "approach": "Investment projects involve connected decisions: whether an activity is open to the investor, what approvals are required, how the entity should be structured and what obligations follow establishment. We approach these questions as one coordinated legal process rather than isolated filing tasks.",
    "faqs": [
      {
        "q": "Can every foreign investor undertake every business activity in Ethiopia?",
        "a": "No. Eligibility and conditions depend on the activity, investor category, applicable investment laws and any sector-specific rules. The current investment framework and restrictions should be checked before committing funds."
      },
      {
        "q": "Is an investment permit the same as company registration?",
        "a": "They are distinct legal and administrative steps. Whether an investment permit is required, and the sequence of permits, incorporation, commercial registration and business licensing, depends on the investor and proposed activity."
      },
      {
        "q": "Can you assist with a joint venture?",
        "a": "Legal assistance may include reviewing the proposed structure, preparing or negotiating shareholder and joint-venture agreements, allocating governance and funding obligations, and identifying approval requirements."
      }
    ],
    "seoTitle": "Foreign Direct Investment & Company Registration in Ethiopia",
    "metaDescription": "Legal support for foreign investment, investment permits, company incorporation, business licensing and joint ventures in Ethiopia."
  },
  "immigration-law": {
    "tagline": "Practical legal guidance for visas, residence, work authorisation and immigration compliance.",
    "intro": "Cross-border work and residence arrangements involve immigration requirements that can affect individuals, families and employers. Yehuanna Law Office advises foreign nationals, employers and organisations on immigration-related legal matters in Ethiopia. We help clients identify the relevant permit or status, understand documentary requirements and address issues that may arise during applications, renewals or changes in circumstances.",
    "services": [
      {
        "title": "Visa and entry-related guidance",
        "text": "Advice on identifying the appropriate visa category and supporting documentation for a proposed visit or stay, subject to the applicant's purpose, nationality and current immigration rules."
      },
      {
        "title": "Residence permits and renewals",
        "text": "Assistance with residence-related applications, renewals and supporting records, including guidance on timing, status conditions and changes that may affect eligibility."
      },
      {
        "title": "Work permits and employer compliance",
        "text": "Advice to employers and foreign employees on work authorisation requirements, supporting employment documentation, renewals and compliance responsibilities. The applicable process depends on the employer, role and governing rules."
      },
      {
        "title": "Immigration status and administrative issues",
        "text": "Legal support in responding to application questions, delays, refusals, status changes and other administrative concerns, including review of available remedies and procedural options."
      }
    ],
    "clients": [
      " Foreign nationals working or residing in Ethiopia",
      " Ethiopian and international employers",
      " International organisations and project operators",
      " Families managing cross-border residence matters"
    ],
    "approach": "Immigration applications are document- and deadline-sensitive. We focus on identifying the correct legal route, checking the consistency of supporting documents and helping clients understand the conditions attached to the status they seek.",
    "faqs": [
      {
        "q": "Does a visa automatically allow a foreign national to work in Ethiopia?",
        "a": "Not necessarily. Permission to enter or stay and authorisation to work are distinct questions. The applicant's activity and current immigration and labour requirements must be checked."
      },
      {
        "q": "When should I start a renewal process?",
        "a": "As early as the applicable rules and administrative process allow. Clients should verify current validity periods, filing windows and documentary requirements rather than relying on assumptions."
      },
      {
        "q": "Can an employer assist with a foreign employee's work authorisation?",
        "a": "Employers commonly have an important role in supporting the relevant process and providing employment documents. The exact obligations and application route depend on the employee's status and the applicable rules."
      }
    ],
    "seoTitle": "Immigration Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Immigration legal advice in Ethiopia on visas, residence permits, work authorisation, renewals and immigration compliance."
  },
  "intellectual-property-law": {
    "tagline": "Protecting the ideas, identity and creative assets that distinguish your business.",
    "intro": "A business's name, brand, creative work, product design and technical innovation can be among its most valuable assets. Intellectual property law provides tools to protect and manage these interests, but rights, registration requirements and enforcement options differ by type of intellectual property. Yehuanna Law Office advises businesses, creators and rights holders on intellectual property matters in Ethiopia.",
    "services": [
      {
        "title": "Trademark strategy and registration",
        "text": "Advice on brand protection, preliminary availability considerations, application documentation, registration processes and responses to issues that may arise during examination or opposition."
      },
      {
        "title": "Copyright and creative works",
        "text": "Advice on copyright ownership, licences, assignments, permissions and disputes involving literary, artistic, audiovisual, software and other protected works."
      },
      {
        "title": "Patents, designs and innovation",
        "text": "Legal guidance on protecting inventions and industrial designs, coordinating with technical specialists where needed, and understanding filing, ownership and commercialisation considerations."
      },
      {
        "title": "IP agreements and enforcement",
        "text": "Drafting and review of licence, assignment, coexistence, confidentiality and technology-related agreements, together with advice on suspected infringement and available enforcement options."
      }
    ],
    "clients": [
      " Businesses and brand owners",
      " Authors, artists, software developers and other creators",
      " Inventors, designers and technology-driven enterprises",
      " Distributors, licensees and commercial partners"
    ],
    "approach": "Intellectual property protection should support the way an asset is created, owned, used and commercialised. We help clients clarify ownership, document permissions, consider appropriate protection and respond when their rights or commercial interests are challenged.",
    "faqs": [
      {
        "q": "Should I register my business name as a trademark?",
        "a": "A business or trade name and a trademark are not necessarily the same legal protection. A trademark assessment can help determine whether a sign is eligible for protection and what filing strategy may be appropriate."
      },
      {
        "q": "Who owns work created by an employee or contractor?",
        "a": "Ownership can depend on the type of work, the applicable law, the employment or services relationship and the terms of the agreement. Written provisions should address ownership and permitted use clearly."
      },
      {
        "q": "What should I do if another business uses my brand?",
        "a": "Preserve examples of the use, dates, online records, product or service details and any relevant registration documents. A legal review can assess the rights involved and proportionate response options."
      }
    ],
    "seoTitle": "Intellectual Property Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Ethiopian IP legal advice on trademarks, copyright, patents, industrial designs, licensing, ownership and infringement disputes."
  },
  "litigation-and-dispute-resolution": {
    "tagline": "Strategic representation focused on evidence, procedure and the client's objectives.",
    "intro": "Disputes can disrupt business operations, personal relationships and financial stability. Effective dispute resolution begins with understanding the facts, the legal rights involved, the available evidence and the outcome the client needs. Yehuanna Law Office advises and represents individuals, businesses and organisations in civil and commercial disputes in Ethiopia, using litigation or alternative resolution procedures where appropriate.",
    "services": [
      {
        "title": "Dispute assessment and case strategy",
        "text": "Early review of the dispute, relevant documents, legal issues, evidence, remedies, costs and procedural considerations. We help clients understand strengths, weaknesses and realistic options before taking major steps."
      },
      {
        "title": "Court litigation and representation",
        "text": "Preparation and handling of civil and commercial claims and responses, pleadings, applications, evidence and hearings, subject to the firm's engagement and the applicable forum and procedure."
      },
      {
        "title": "Negotiation, mediation and settlement",
        "text": "Advice and support in structured negotiations and settlement discussions. Where a negotiated outcome is appropriate, we help clients evaluate terms, document commitments and consider enforceability."
      },
      {
        "title": "Arbitration and contractual disputes",
        "text": "Advice on arbitration clauses, jurisdictional questions, commencement and defence of proceedings, evidence and award-related issues under the applicable agreement and law."
      }
    ],
    "clients": [
      " Businesses and commercial counterparties",
      " Individuals with civil claims or contractual disputes",
      " Investors, contractors, lenders and suppliers",
      " Organisations seeking to prevent or resolve disputes"
    ],
    "approach": "A strong dispute strategy is not measured only by how forcefully a claim is pursued. It also considers evidence, procedure, time, cost, enforceability and the client's wider objectives. We aim to provide candid assessments and a disciplined approach to each matter.",
    "faqs": [
      {
        "q": "Should I send a legal notice before filing a case?",
        "a": "That depends on the contract, the type of claim, any mandatory pre-action steps and the procedural rules. A notice may be useful or required in some matters, but it should be tailored to the facts."
      },
      {
        "q": "Is arbitration always better than court litigation?",
        "a": "No. The appropriate route depends on the agreement, subject matter, urgency, available remedies, cost, confidentiality and enforceability considerations."
      },
      {
        "q": "What should I bring to an initial dispute consultation?",
        "a": "Bring contracts, correspondence, notices, invoices, payment records, relevant decisions, a timeline of events and any court or administrative documents. Preserve originals and avoid altering records."
      }
    ],
    "seoTitle": "Litigation & Dispute Resolution in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Legal representation in Ethiopia for civil and commercial litigation, arbitration, negotiation, mediation and contractual disputes."
  },
  "ngos-and-charity-law": {
    "tagline": "Legal support for organisations pursuing public benefit and social impact.",
    "intro": "Civil society organisations operate within a legal framework that governs their establishment, registration, governance, activities, reporting and accountability. Yehuanna Law Office advises local and international non-governmental organisations, charities, associations and related stakeholders on legal matters affecting their operations in Ethiopia. We help organisations understand applicable obligations and build sound governance and documentation practices.",
    "services": [
      {
        "title": "Establishment, registration and legal status",
        "text": "Advice on the appropriate legal form, registration pathway, founding documents and supporting information required for establishment or changes to an organisation's legal status."
      },
      {
        "title": "Governance and internal documentation",
        "text": "Drafting and review of constitutive documents, board and general assembly procedures, internal policies, delegated authority, conflict-of-interest provisions and governance records."
      },
      {
        "title": "Regulatory compliance and reporting",
        "text": "Guidance on obligations relevant to the organisation's activities, funding, reporting, records, governance and regulatory interactions. Requirements are assessed according to the organisation's legal category and current rules."
      },
      {
        "title": "Operational agreements and employment",
        "text": "Review of grant, partnership, service, procurement, employment and other operational agreements, including responsibilities, permitted use of funds, reporting and termination provisions."
      }
    ],
    "clients": [
      " Local and international civil society organisations",
      " Charities, associations and membership organisations",
      " Founders, board members and senior management",
      " Donors, implementing partners and project operators"
    ],
    "approach": "Organisations need governance that works in practice as well as documents that satisfy formal requirements. We focus on helping clients understand their legal status, clarify decision-making responsibilities and maintain records and agreements suited to their activities.",
    "faqs": [
      {
        "q": "Does every non-profit organisation follow the same registration process?",
        "a": "No. The appropriate process depends on the organisation's legal form, activities, founders and whether it is local or foreign. The current requirements should be confirmed with the competent authority."
      },
      {
        "q": "Why are governance documents important for an NGO?",
        "a": "They help define authority, membership, board responsibilities, financial oversight, conflicts of interest and decision-making procedures. Clear governance supports accountability and continuity."
      },
      {
        "q": "Can an NGO receive foreign funding?",
        "a": "Funding eligibility and conditions depend on the organisation's status, activities and applicable laws and directives. The organisation should obtain advice based on its specific circumstances before entering funding arrangements."
      }
    ],
    "seoTitle": "NGO & Charity Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Legal services for NGOs and charities in Ethiopia, including registration, governance, compliance, reporting and operational agreements."
  },
  "real-estate-law": {
    "tagline": "Careful legal guidance for property transactions, land-use rights and real estate disputes.",
    "intro": "Real estate transactions require more than agreement on price. Buyers, sellers, developers, landlords, tenants and investors must understand the legal status of the property or land-use right, the documents supporting the transaction, applicable approvals and any restrictions or competing claims. Yehuanna Law Office advises clients on real estate and property-related legal matters in Ethiopia, with attention to the country's land tenure framework and the specific rules governing the property concerned.",
    "services": [
      {
        "title": "Property and title-related due diligence",
        "text": "Review of available title or holding documents, registration records, contractual history, encumbrances, disputes, permits and other information relevant to the proposed transaction. The scope depends on the type and location of the property."
      },
      {
        "title": "Sale, lease and transfer agreements",
        "text": "Drafting, review and negotiation of sale, lease, sublease, development and other property-related agreements, including payment, possession, use, maintenance, default, termination and dispute terms."
      },
      {
        "title": "Land-use, development and regulatory matters",
        "text": "Advice on urban land lease arrangements, land-use permissions, development approvals, construction-related property issues and dealings with relevant public authorities, subject to applicable federal and regional rules."
      },
      {
        "title": "Property disputes and claims",
        "text": "Advice and representation concerning possession, boundaries, contractual breaches, lease disputes, competing claims, compensation and other property-related disagreements."
      }
    ],
    "clients": [
      " Property buyers, sellers and holders of land-use rights",
      " Real estate developers and investors",
      " Landlords, tenants and commercial occupiers",
      " Businesses and individuals involved in property disputes"
    ],
    "approach": "Property rights and transactions in Ethiopia are shaped by a specific legal and administrative framework. We focus on verifying the nature of the right being transferred or used, reviewing the supporting records and identifying approvals, restrictions and dispute risks before clients commit.",
    "faqs": [
      {
        "q": "Does buying a building mean buying ownership of the land beneath it?",
        "a": "Not necessarily. Ethiopia's land tenure framework distinguishes land ownership from rights to use or hold land and from ownership of buildings or other improvements. The exact legal interest must be established from the documents and applicable law."
      },
      {
        "q": "What should be checked before entering a property transaction?",
        "a": "Review the relevant holding or title documents, registration information, identity and authority of the parties, encumbrances, disputes, permits, payment terms and required approvals. The checks differ by property type and location."
      },
      {
        "q": "Can a lease or property dispute be resolved without court proceedings?",
        "a": "Some disputes may be resolved through negotiation or other agreed procedures, depending on the contract and applicable law. Any settlement should be documented carefully and checked for legal effect."
      }
    ],
    "seoTitle": "Real Estate Law in Ethiopia | Yehuanna Law Office",
    "metaDescription": "Real estate legal advice in Ethiopia on property due diligence, sale and lease agreements, land-use matters and property disputes.  Website-wide quality standards Consistency should come from the page architecture, not duplicated paragraphs. Keep the same visual hierarchy across all practice pages, but retain distinct introductions, service descriptions, FAQs and related-page links. Use one primary search phrase per page, natural supporting terms and descriptive internal links. Avoid keyword stuffing and avoid claims such as “leading,” “best,” “guaranteed,” “expert” or “years of experience” unless the firm can substantiate them. Suggested cross-linking   Banking & Insurance ↔ Corporate & Commercial; Due Diligence; Litigation & Dispute Resolution.   Construction ↔ Real Estate; Corporate & Commercial; Litigation & Dispute Resolution.   Corporate & Commercial ↔ Due Diligence; FDI & Company Registration; Dissolution & Bankruptcy.   Dissolution & Bankruptcy ↔ Corporate & Commercial; Banking & Insurance; Litigation & Dispute Resolution.   Due Diligence ↔ Corporate & Commercial; FDI & Company Registration; Real Estate.   Employment ↔ Corporate & Commercial; NGOs & Charity; Litigation & Dispute Resolution.   Family ↔ Litigation & Dispute Resolution; Real Estate (where property issues overlap).   FDI & Company Registration ↔ Corporate & Commercial; Due Diligence; Immigration.   Immigration ↔ FDI & Company Registration; Employment; Corporate & Commercial.   Intellectual Property ↔ Corporate & Commercial; Due Diligence; Litigation & Dispute Resolution.   Litigation & Dispute Resolution ↔ all practice pages where a dispute-resolution need arises.   NGOs & Charity ↔ Employment; Corporate & Commercial; FDI & Company Registration (where relevant).   Real Estate ↔ Construction; Due Diligence; Litigation & Dispute Resolution.   Legal framework and editorial verification The following official or institutional sources are useful starting points for counsel's final legal review. They are not an exhaustive list, and their inclusion does not mean every provision applies to every matter. Confirm amendments, implementing regulations, directives, regional laws and current administrative practice before publishing specific legal propositions.  Banking: National Bank of Ethiopia materials and Banking Business Proclamation No. 1360/2025; insurance legislation including Insurance Business Proclamation No. 746/2012 and amendments. Official starting point: https://nbe.gov.et/mandates/proclamation/  Employment: Labour Proclamation No. 1156/2019 and subsequent applicable amendments or instruments. Ministry of Justice: https://justice.gov.et/en/law/labour-proclamation/  Investment and company establishment: Investment Proclamation No. 1180/2020, Investment Regulation No. 474/2020, Investment Regulation No. 517/2022, Commercial Registration and Business Licensing Proclamation No. 980/2016, and the Commercial Code. Ethiopian Investment Commission: https://investethiopia.gov.et/publications/  Civil society organisations: Organizations of Civil Societies Proclamation No. 1113/2019. Ministry of Justice: https://justice.gov.et/en/law/organizations-of-civil-societies-proclamation/  Intellectual property: trademark, copyright and patent legislation and current Ethiopian Intellectual Property Authority guidance. EIPA: https://eipa.gov.et/proclamation-and-regulation/  Family and property: applicable federal and regional family laws, Urban Lands Lease Holding Proclamation No. 721/2011, expropriation legislation and relevant regional land administration laws. Ministry of Justice: https://justice.gov.et/en/ and https://justice.gov.et/am/law/urban-lands-lease-holding-proclamation/  Disputes, insolvency and construction: review the current Commercial Code, insolvency framework, arbitration legislation, Civil Procedure Code, procurement rules where applicable, construction contracts and sector-specific instruments.  Prepared as website copy for Yehuanna Law Office. Final legal and factual approval should be given by the firm's responsible Ethiopian legal practitioners before publication."
  }
};
