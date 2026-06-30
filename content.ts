export const content = {
  meta: {
    name: "Pavan Kalyan G",
    role: "Finance & Marketing",
    title: "Pavan Kalyan G — Finance & Marketing Analyst",
    description:
      "MBA candidate specializing in Finance & Marketing. Turning financial data and consumer behaviour into business decisions.",
    email: "pavankalyangwork@gmail.com",
    phone: "+91 78929 72119",
    location: "Mysuru, Karnataka, India",
    linkedin: "#",
    resumeUrl: "#",
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Hi! I'm Pavan Kalyan G",
    rotatingWords: ["Finance", "Marketing", "Business"],
    headlineSuffix: "Analyst",
    sub: "Transforming data into business insights and strategies that drive growth.",
    stats: [
      { value: 2, suffix: "", label: "internships completed" },
      
    ],
    tagline: "Business Analyst · Finance & Marketing Specialist",
  },

  about: {
    heading: "A finance & marketing mind, built on data and curiosity.",
    body: [
      "I'm an MBA candidate specializing in Finance and Marketing, with hands-on exposure to both financial services and consumer research through industry internships. My grounding is in financial management, market analysis, and customer-centric strategy.",
      "I like working with numbers until they start telling a story — whether that's a lending portfolio's risk profile or what actually makes someone choose one dairy brand over another. I believe the best business decisions are the ones backed by evidence, not instinct alone.",
      "Right now I'm looking for a team where I can apply that analytical instinct, learn fast, and contribute to real growth.",
    ],
  },

  process: [
    {
      n: "01",
      title: "Research",
      detail: "Market & financial data gathering",
    },
    {
      n: "02",
      title: "Analyze",
      detail: "Statistical & financial analysis",
    },
    {
      n: "03",
      title: "Strategize",
      detail: "Insight-driven recommendations",
    },
    {
      n: "04",
      title: "Deliver",
      detail: "Reports & business presentations",
    },
  ],

  experience: [
    {
      id: "ambit",
      org: "Ambit Finvest Pvt. Ltd.",
      role: "Finance Intern",
      period: "Sept 2025 — Nov 2025",
      summary:
        "Hands-on exposure to NBFC lending operations, financial analysis, and risk assessment.",
      detail:
        "Assisted with financial analysis, customer documentation, and loan processing inside a live NBFC lending environment. Built a working understanding of financial reporting, risk assessment, and customer relationship management from the ground up.",
      tags: ["Financial Analysis", "Risk Assessment", "Loan Processing", "NBFC Operations"],
    },
    {
      id: "manmul",
      org: "Mandya Milk Union Ltd. (MANMUL)",
      role: "Marketing Intern",
      period: "Mar 2026 — Apr 2026",
      summary:
        "Consumer behaviour research and market analysis for Nandini dairy products.",
      detail:
        "Studied customer preferences, purchasing behaviour, and the factors driving buying decisions for Nandini dairy products — turning field research into insights that support marketing strategy and improve customer satisfaction.",
      tags: ["Consumer Behaviour", "Market Research", "Brand Strategy"],
    },
  ],

  projects: [
    {
      id: "ambit-analysis",
      title: "Financial & Organizational Analysis of Ambit Finvest Pvt. Ltd.",
      summary:
        "A detailed evaluation of profitability, liquidity, and lending operations, with recommendations for organizational improvement.",
      tags: ["Financial Statement Analysis", "Organizational Performance", "Risk Assessment", "Business Operations"],
    },
    {
      id: "manmul-research",
      title: "Consumer Buying Behaviour Analysis — MANMUL Dairy Products",
      summary:
        "Primary research and statistical analysis into what drives customer satisfaction and purchase decisions for Nandini dairy products.",
      tags: ["Consumer Behaviour", "Market Research", "Customer Satisfaction", "Marketing Strategy"],
    },
  ],

  skills: {
    Finance: ["Financial Analysis", "Financial Reporting", "Ratio Analysis", "Budgeting", "Risk Assessment"],
    Marketing: ["Market Research", "Consumer Behaviour Analysis", "Brand Analysis", "Marketing Strategy", "CRM"],
    Business: ["Business Analytics", "Strategic Planning", "Data Interpretation", "Problem Solving"],
    Tools: ["Excel", "SPSS", "Power BI", "Tally ERP", "Google Sheets", "PowerPoint"],
  },

  education: [
  {
    degree: "MBA — Finance & Marketing",
    school: "Vidyavardhaka College of Engineering, Mysuru",
    period: "2024 — 2026",
    score: "CGPA 6.87",
  },
  {
    degree: "B.Com",
    school: "University of Mysore",
    period: "2021 — 2024",
    score: "CGPA 7.71",
  },
],

  testimonials: [
    {
      quote:
        "Pavan picked up our lending workflows fast and asked the right questions before touching the numbers. Reliable from day one.",
      name: "Internship Supervisor",
      org: "Ambit Finvest Pvt. Ltd.",
    },
    {
      quote:
        "His research on consumer behaviour was thorough and well structured — exactly the kind of insight our marketing team needed.",
      name: "Faculty Mentor",
      org: "MANMUL Project Guide",
    },
    {
      quote:
        "Analytical, calm under deadlines, and genuinely curious about the 'why' behind every number.",
      name: "Academic Mentor",
      org: "Vidyavardhaka College of Engineering",
    },
  ],

  cta: {
    eyebrow: "Open to opportunities",
    heading: "Let's create value, together.",
  },

  footer: {
    note: "Designed & built by Pavan Kalyan G.",
    year: "2026",
  },
};

export type Content = typeof content;
