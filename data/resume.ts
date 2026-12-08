export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  stack: string[];
  organization: string;
  metrics: string[];
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  tagline: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: "Internship" | "Full-Time / Finance" | "Entrepreneurship";
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const RESUME = {
  name: "Amit Dwivedi",
  initials: "AD",
  headlineRole: "Data Analyst & Business Analyst",
  subRoles: [
    "Power BI",
    "SQL",
    "Python",
    "Advanced Excel",
    "Tableau",
    "AI Automation",
  ],
  location: "India",
  availability: "Open to Data Analyst & Business Analyst roles",
  portraitSrc: "/images/amit-dwivedi-cutout.png",
  portraitAlt: "Portrait of Amit Dwivedi in a navy blazer and light blue shirt",
  contact: {
    phone: "+91 9211411806",
    email: "mr.raj.1807@gmail.com",
    linkedin: "https://linkedin.com/in/amitofficial1807",
    linkedinDisplay: "linkedin.com/in/amitofficial1807",
    github: "https://github.com/mrraj1807-max",
    githubDisplay: "github.com/mrraj1807-max",
    portfolio: "https://amitportfolio.infy.click",
    portfolioDisplay: "amitportfolio.infy.click",
  },
  summary:
    "Data Analyst with hands-on experience turning raw data into business insights using Power BI, SQL, Python and Advanced Excel. Built end-to-end dashboards across finance, sales, marketing, supply chain and hospitality—including a hotel analytics dashboard on 134K+ bookings with 30+ DAX measures—and completed the IBM SkillsBuild Data Analytics with AI internship in predictive modelling.",
  lenses: [
    {
      title: "BI & Visual Storytelling",
      description:
        "Designing decision-ready Power BI and Tableau models with Row-Level Security, clean star schemas, and executive KPI layers.",
    },
    {
      title: "Finance Domain Rigor",
      description:
        "Grounded in real accounting operations at HR Electrical since 2023—reconciliation, financial reporting, and audit-grade accuracy.",
    },
    {
      title: "Business Analysis & Root Cause",
      description:
        "Translating ambiguous stakeholder questions into BRDs, gap analyses, KPI trees, and hypothesis-driven recommendations.",
    },
    {
      title: "AI & Workflow Automation",
      description:
        "Pairing predictive analytics in Python with n8n, Make, and Generative AI workflows to eliminate repetitive reporting bottlenecks.",
    },
  ],
  impactMetrics: [
    {
      value: "134K+",
      label: "Bookings Analysed",
      context: "Across 25 hotels & 4 cities in Elezium",
    },
    {
      value: "₹1.71B",
      label: "Revenue Surfaced",
      context: "57.9% occupancy & 24.8% cancellation tracking",
    },
    {
      value: "30+",
      label: "DAX Measures",
      context: "Revenue, Occupancy %, ADR & RevPAR",
    },
    {
      value: "2023–Now",
      label: "Finance & Ops",
      context: "Accounting accuracy at HR Electrical",
    },
  ] satisfies ImpactMetric[],
  projects: [
    {
      slug: "elezium-hotel-analytics",
      title: "Elezium Hotel Analytics",
      subtitle: "Hospitality Revenue & Occupancy Intelligence",
      organization: "Power BI · Kaggle (Unguided)",
      stack: ["Power BI", "DAX", "Power Query", "Data Modelling"],
      metrics: ["134K+ Bookings", "₹1.71B Revenue", "40+ Visuals", "6 Tooltip Pages"],
      summary:
        "End-to-end Power BI hospitality suite tracking 25 hotels across 4 cities and 7 booking platforms with 30+ custom DAX measures for Revenue, Occupancy %, ADR, and RevPAR.",
      highlights: [
        "Built a Power BI dashboard on 134K+ bookings across 25 hotels in 4 cities, with 40+ visuals and 6 tooltip pages.",
        "Created 30+ DAX measures for Revenue, Occupancy %, ADR and RevPAR.",
        "Surfaced ₹1.71B revenue at 57.9% occupancy and a 24.8% cancellation rate across 7 booking platforms.",
      ],
    },
    {
      slug: "business-insights-360",
      title: "Business Insights 360",
      subtitle: "Retail & E-commerce Enterprise Command Center",
      organization: "Power BI · Codebasics",
      stack: ["Power BI", "Row-Level Security", "SQL", "Data Modelling"],
      metrics: ["4 Core Departments", "Regional RLS", "Scheduled Refresh"],
      summary:
        "Multi-department executive BI platform unifying finance, sales, marketing, and supply chain performance with governed regional row-level security.",
      highlights: [
        "Developed dashboards covering finance, sales, marketing and supply chain operations.",
        "Implemented regional row-level security and managed scheduled data refresh and model maintenance.",
      ],
    },
    {
      slug: "saas-pipeline-conversion",
      title: "SaaS Pipeline Conversion Analysis",
      subtitle: "Funnel Bottleneck & Hypothesis Diagnostics",
      organization: "Hypothesis Testing · upGrad Campus x PwC India",
      stack: ["Hypothesis Testing", "Business Analysis", "KPI Design", "RCA"],
      metrics: ["Funnel Diagnostics", "Root Cause Analysis", "Growth Strategy"],
      summary:
        "Structured analytical investigation of SaaS sales pipeline drop-offs to isolate conversion blockers and design testable revenue improvement levers.",
      highlights: [
        "Analysed SaaS sales pipeline data to investigate low conversion rates and identify underlying issues.",
        "Formulated improvement strategies using a hypothesis-driven analytical approach.",
      ],
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      category: "BI & Visualization",
      tagline: "Executive dashboards & governed semantic models",
      items: [
        "Power BI",
        "DAX",
        "Power Query",
        "Data Modelling",
        "Row-Level Security",
        "Tableau",
        "Microsoft Fabric",
      ],
    },
    {
      category: "SQL & Databases",
      tagline: "Analytical querying & relational transformation",
      items: [
        "MySQL",
        "Joins",
        "CTEs",
        "Subqueries",
        "Window Functions",
        "Views",
      ],
    },
    {
      category: "Data Analysis",
      tagline: "Turning noisy datasets into validated decisions",
      items: [
        "Exploratory Data Analysis (EDA)",
        "Data Cleaning",
        "Demand Forecasting",
        "Predictive Analytics",
        "Hypothesis Testing",
      ],
    },
    {
      category: "Programming & Tools",
      tagline: "Data pipelines, spreadsheets & delivery tracking",
      items: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Advanced Excel",
        "Jira",
      ],
    },
    {
      category: "Business Analysis",
      tagline: "Bridging stakeholder goals & analytical execution",
      items: [
        "Requirement Gathering",
        "BRD",
        "Gap Analysis",
        "KPI Identification",
        "Root Cause Analysis",
      ],
    },
    {
      category: "AI & Automation",
      tagline: "Modern workflow orchestration & intelligent assistants",
      items: [
        "Generative AI",
        "Prompt Engineering",
        "n8n",
        "Make",
        "AI Workflow Automation",
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: "Data Analytics with AI Intern",
      organization: "IBM SkillsBuild Academic Internship",
      period: "Jul 2026 – Sep 2026",
      type: "Internship",
      points: [
        "Executed an end-to-end predictive analytics project covering data cleaning, exploratory data analysis and predictive modelling.",
        "Presented actionable insights from project findings to support data-driven decision-making.",
      ],
    },
    {
      role: "Accountant",
      organization: "HR Electrical",
      period: "2023 – Present",
      type: "Full-Time / Finance",
      points: [
        "Manage daily accounting operations, including bookkeeping, account reconciliation and financial reporting, while maintaining financial accuracy.",
      ],
    },
    {
      role: "Founder",
      organization: "Varvito Fashion",
      period: "Entrepreneurial Venture",
      type: "Entrepreneurship",
      points: [
        "Founded an online fashion brand and managed product listings on Amazon, Flipkart and Meesho.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "Online MBA – Data Science and Business Analytics",
      institution: "Lovely Professional University",
      period: "Pursuing",
    },
    {
      degree: "B.A. (Hons.) Political Science",
      institution: "University of Delhi",
      period: "2022 – 2026",
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      title: "Google Analytics Certificate",
      issuer: "Google",
    },
    {
      title: "Python for Data Analysis",
      issuer: "IIT Roorkee",
    },
    {
      title: "Data Analytics Bootcamp",
      issuer: "Codebasics",
    },
    {
      title: "Business Analytics & Consulting Certificate",
      issuer: "upGrad Campus in association with PwC India",
    },
  ],
};

