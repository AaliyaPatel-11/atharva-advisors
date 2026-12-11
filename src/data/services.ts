export interface ServiceSubItem {
  number: string;
  title: string;
  intro?: string;
  points: string[];
}

export interface ServicePractice {
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  heroImage: string;
  secondaryImage: string;
  overview: string;
  highlights: string[];
  subServices: ServiceSubItem[];
}

export const servicesData: ServicePractice[] = [
  {
    slug: "direct-tax",
    shortTitle: "Direct Tax & Regulatory",
    title: "Tax & Regulatory Services",
    subtitle:
      "Combining technical expertise, commercial insight, and strategic thinking to support growth, compliance, and risk mitigation.",
    heroImage: "/images/tax-planning.jpg",
    secondaryImage: "/images/global-strategy.jpg",
    overview:
      "At Atharva Advisors, we help businesses navigate an increasingly complex tax and regulatory landscape with confidence. Our approach combines technical expertise, commercial insight, and strategic thinking to deliver practical solutions that support business growth, ensure compliance, and mitigate risk.",
    highlights: [
      "Corporate Tax Advisory",
      "Tax Compliance",
      "Litigation Support",
    ],
    subServices: [
      {
        number: "01",
        title: "Corporate Tax Advisory",
        intro:
          "As tax regulations continue to evolve globally, businesses must ensure that their tax positions not only comply with applicable laws but also withstand regulatory and stakeholder scrutiny. We view tax strategy as an integral component of overall business strategy and work closely with clients to align their tax objectives with their commercial goals.",
        points: [
          "Strategic tax planning and structuring for multinational corporations, domestic enterprises, and high-net-worth individuals.",
          "Advisory on business entry strategies, holding company structures, capitalization, and supply chain optimization.",
          "Evaluation and implementation of tax incentives and benefits.",
          "Cross-border cash repatriation strategies and exit/sale transaction structuring.",
          "Advisory on inbound and outbound investments, including tax-efficient structuring, risk assessment, and compliance management.",
          "Assistance in designing and implementing sustainable tax governance frameworks.",
        ],
      },
      {
        number: "02",
        title: "Tax Compliance",
        intro:
          "Modern tax compliance extends far beyond the filing of annual tax returns. Regulatory authorities increasingly require detailed disclosures, ongoing reporting, and robust documentation to support tax positions. Businesses must therefore adopt a proactive approach to compliance and risk management.",
        points: [
          "Preparation, review, and filing of corporate income tax returns.",
          "Review and enhancement of internal tax compliance processes and controls.",
          "End-to-end outsourced tax compliance solutions.",
          "Assistance with tax registrations and regulatory filings.",
          "Obtaining Nil or Lower Withholding Tax Certificates and other tax authority approvals.",
          "Preparation of tax certifications and related documentation.",
          "Support in managing tax reporting and regulatory disclosure requirements.",
          "Corporate tax litigation assistance, including representation before tax authorities and appellate forums.",
        ],
      },
      {
        number: "03",
        title: "Litigation Support",
        intro:
          "Tax disputes and regulatory investigations require a strategic and well-coordinated response. Our litigation team provides comprehensive support throughout the dispute resolution process, helping clients effectively manage risks and defend their positions before various authorities and judicial forums.",
        points: [
          "Representation before tax authorities, appellate authorities, tribunals, and courts.",
          "Drafting and filing of replies, objections, appeals, and legal submissions.",
          "Strategic assistance during tax audits, investigations, surveys, and summons proceedings.",
          "Drafting of writ petitions, special applications, and Advance Ruling applications.",
          "End-to-end management of multi-jurisdictional and PAN-India litigation matters.",
          "Technology-enabled litigation tracking and document management solutions.",
          "Risk assessment and dispute resolution strategies aimed at minimizing tax exposure and business disruption.",
        ],
      },
    ],
  },
  {
    slug: "goods-and-services-tax",
    shortTitle: "Goods & Services Tax (GST)",
    title: "Goods and Services Tax (GST) Advisory & Compliance",
    subtitle:
      "Combining deep technical precision with practical business insights across the indirect tax lifecycle.",
    heroImage: "/images/gst-analytics.jpg",
    secondaryImage: "/images/city-globe.jpg",
    overview:
      "We provide comprehensive GST advisory and compliance services, combining technical expertise with practical business insights to help organisations navigate complex GST regulations, optimise tax positions and mitigate compliance risks.",
    highlights: [
      "GST Supply-Chain & ITC Optimisation",
      "Multi-State Compliance, GSTR-9 & GSTR-9C",
      "Refunds, Due Diligence & Advance Rulings",
    ],
    subServices: [
      {
        number: "01",
        title: "GST Advisory & Strategic Consulting",
        points: [
          "Advisory on complex GST matters, including tariff classification, rate determination, applicability of exemptions and interpretation of GST provisions.",
          "GST impact assessments for changes in business models, introduction of new products or services, mergers, acquisitions and corporate restructurings.",
          "Transaction structuring and supply-chain advisory to optimise GST incidence and maximise eligible Input Tax Credit (ITC).",
          "Advisory on place of supply, valuation and taxability of domestic, inter-State and cross-border transactions.",
        ],
      },
      {
        number: "02",
        title: "GST Compliance & Return Filing",
        points: [
          "Preparation and filing of annual GST returns, including GSTR-9 and GSTR-9C, along with supporting reconciliations and financial statement mapping.",
          "End-to-end GST compliance management, including periodic return filings, procedural compliances and statutory documentation.",
          "Design and implementation of automated GST compliance processes to facilitate accurate, efficient and timely statutory filings.",
          "GST registration strategy and compliance framework development for businesses operating across multiple States.",
        ],
      },
      {
        number: "03",
        title: "Input Tax Credit (ITC) Advisory",
        points: [
          "Detailed assessment of ITC eligibility, identification of blocked credits and evaluation of statutory restrictions.",
          "Reconciliation of ITC between books of accounts, GSTR-2B and GST returns.",
          "Advisory on ITC optimisation, reversals, re-availment and compliance with applicable GST provisions.",
          "Review of credit utilisation and implementation of appropriate ITC management frameworks.",
        ],
      },
      {
        number: "04",
        title: "GST Refunds & Export Benefits",
        points: [
          "Advisory and assistance in claiming GST refunds arising from exports of goods and services.",
          "Refund claims relating to the Inverted Duty Structure (IDS) and other eligible refund categories.",
          "Assistance with refund documentation, reconciliations, application filing and representation before GST authorities.",
          "Support in addressing refund-related queries, deficiencies and departmental objections.",
        ],
      },
      {
        number: "05",
        title: "GST Reviews, Due Diligence & Risk Assessment",
        points: [
          "Comprehensive GST due diligence in connection with mergers, acquisitions, investments and business transactions.",
          "Periodic GST reviews and health checks to identify potential tax exposures, compliance gaps and areas of improvement.",
          "Independent assessment of GST positions, return filings, ITC claims and statutory compliances.",
          "Identification of historical GST exposures and recommendations for corrective measures and risk mitigation.",
        ],
      },
      {
        number: "06",
        title: "Advanced GST Opinions & Representation Support",
        points: [
          "Preparation of detailed GST opinions on complex, ambiguous and contentious tax positions.",
          "Assistance with advance ruling applications in relation to novel, complex or disputed GST matters.",
          "Advisory on GST classification, applicable tax rates, exemptions and interpretation of statutory provisions.",
          "Review of commercial agreements, contracts and transaction documentation to ensure consistency with applicable GST provisions and intended tax positions.",
        ],
      },
      {
        number: "07",
        title: "Multi-State & Group Entity GST Structuring",
        points: [
          "GST registration strategy and compliance framework for multi-State business operations.",
          "Advisory on cross-charge arrangements, Input Service Distributor (ISD) mechanisms and inter-company cost allocations.",
          "Structuring of transactions between group entities to ensure GST efficiency and regulatory compliance.",
          "Advisory on valuation and documentation of related-party and distinct-person transactions.",
        ],
      },
    ],
  },
  {
    slug: "customs-international-trade",
    shortTitle: "Customs & International Trade",
    title: "Customs and International Trade",
    subtitle:
      "Optimising duty costs, unlocking trade incentives, and streamlining cross-border supply chains.",
    heroImage: "/images/customs-harbor.jpg",
    secondaryImage: "/images/customs-sea.jpg",
    overview:
      "We provide comprehensive customs and international trade advisory services, helping businesses optimise duty costs, leverage available trade incentives, streamline cross-border operations and ensure compliance with applicable regulatory requirements.",
    highlights: [
      "HSN Classification, SVB & FTA Duty Optimisation",
      "RoDTEP, EPCG, MOOWR, SEZ & FTWZ Schemes",
      "DGFT Compliance, Customs Audits & Litigation",
    ],
    subServices: [
      {
        number: "01",
        title: "Customs Classification & Valuation Advisory",
        points: [
          "Advisory on tariff classification, HSN code determination, tariff reclassification and customs valuation.",
          "Advisory on related-party transactions, royalty inclusion and alignment of customs valuation with transfer pricing positions.",
          "Assistance and representation before the Special Valuation Branch (SVB).",
        ],
      },
      {
        number: "02",
        title: "Import Duty Optimisation & Trade Benefits",
        points: [
          "Advisory on customs duty optimisation through MFN rates, applicable exemptions and preferential tariff benefits.",
          "Assistance in evaluating and claiming benefits under Free Trade Agreements (FTAs), including rules of origin and preferential origin determination.",
          "Customs duty planning for cross-border transactions and international supply chains.",
        ],
      },
      {
        number: "03",
        title: "Export Incentives & Foreign Trade Policy Advisory",
        points: [
          "Advisory on structuring and optimising export incentives under RoDTEP, EPCG, Advance Authorisation, Duty Drawback, EOU, MOOWR and other FTP-linked schemes.",
          "Assistance with eligibility assessment, applications, authorisations and ongoing compliance requirements.",
        ],
      },
      {
        number: "04",
        title: "DGFT Advisory & Trade Regulatory Compliance",
        points: [
          "Assistance with IEC registration, product-specific import and export licences and other DGFT authorisations.",
          "Advisory on Foreign Trade Policy provisions, restricted goods and applicable trade regulatory requirements.",
        ],
      },
      {
        number: "05",
        title: "SEZ & FTWZ Advisory",
        points: [
          "Advisory on SEZ and FTWZ structuring, benefit optimisation and regulatory compliance.",
          "Assistance with denotification, demarcation of Non-Processing Areas (NPAs) for vacant premises and exit structuring.",
        ],
      },
      {
        number: "06",
        title: "Bonded Warehousing & MOOWR Advisory",
        points: [
          "Advisory on bonded warehousing structures and customs duty optimisation.",
          "Assistance in obtaining MOOWR approvals, scheme implementation and compliance with applicable procedural requirements.",
        ],
      },
      {
        number: "07",
        title: "Regulatory Approvals & Registrations",
        points: [
          "Assistance in obtaining registrations and approvals under MOOWR, SEZ, EOU, STP and AEO schemes.",
          "Assistance with Non-STP registration for software exporters and advisory on SOFTEX compliance.",
          "Guidance on documentation, procedural requirements and implementation of Standard Operating Procedures (SOPs).",
        ],
      },
      {
        number: "08",
        title: "Customs Compliance Reviews & Due Diligence",
        points: [
          "Conducting customs audits, periodic compliance reviews and due diligence to identify potential duty exposures and regulatory gaps.",
          "Review of classification, valuation, exemption claims and adherence to customs regulations.",
          "Recommendations on corrective measures and customs risk mitigation.",
        ],
      },
      {
        number: "09",
        title: "Customs Litigation & Representation",
        points: [
          "Assistance in responding to departmental notices, queries, audits and adjudication proceedings.",
          "Representation before customs authorities, the SVB and appellate authorities in customs-related matters.",
        ],
      },
    ],
  },
];
