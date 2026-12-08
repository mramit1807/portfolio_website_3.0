export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export type ProjectCategory =
  | "Power BI"
  | "SQL"
  | "Python"
  | "Excel"
  | "Business Analysis";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  stack: string[];
  organization: string;
  deliverables: string[];
  metrics: string[];
  summary: string;
  highlights: string[];
  previewImage?: string;
  githubUrl?: string;
  featured?: boolean;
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

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  category: "Analytics & BI" | "AI & GenAI" | "Python & SQL";
  skills: string[];
  verifyUrl?: string;
  image: string;
  isBadge?: boolean;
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
  portraitAlt:
    "Portrait of Amit Dwivedi in a navy blazer and light blue shirt",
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
  aboutStory: [
    "Aspiring Data Analyst and Business Analyst with 2+ years of hands-on experience in accounting & financial reporting, I bridge the gap between financial precision and data-driven strategy.",
    "I built my data foundation through a Professional Certificate in Business Analytics & Consulting (upGrad, in partnership with PwC India), along with a hands-on virtual Data Analyst internship with AtliQ Technologies, where I worked through real business case studies across telecom, supply chain, retail, and finance.",
    "Along the way, I've come to genuinely enjoy turning messy, raw data into dashboards and insights people can actually act on — and I'm always looking for smarter, faster ways to get there.",
  ],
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
      category: "Power BI",
      organization: "Power BI · Kaggle (Unguided)",
      stack: ["Power BI", "DAX", "Power Query", "Data Modelling"],
      deliverables: [
        "Elizium Hotels.pbix",
        "fact_bookings & dim CSVs",
        "metrics_list.xlsx",
      ],
      metrics: [
        "134K+ Bookings",
        "₹1.71B Revenue",
        "40+ Visuals",
        "6 Tooltip Pages",
      ],
      summary:
        "End-to-end Power BI hospitality suite tracking 25 hotels across 4 cities and 7 booking platforms with 30+ custom DAX measures for Revenue, Occupancy %, ADR, and RevPAR.",
      highlights: [
        "Built a Power BI dashboard on 134K+ bookings across 25 hotels in 4 cities, with 40+ visuals and 6 tooltip pages.",
        "Created 30+ DAX measures for Revenue, Occupancy %, ADR and RevPAR.",
        "Surfaced ₹1.71B revenue at 57.9% occupancy and a 24.8% cancellation rate across 7 booking platforms.",
      ],
      featured: true,
    },
    {
      slug: "business-insights-360",
      title: "Business Insights 360",
      subtitle: "AtliQ Hardware Multi-Department BI Command Center",
      category: "Power BI",
      organization: "Power BI & SQL · Codebasics",
      stack: [
        "Power BI",
        "Row-Level Security",
        "SQL",
        "DAX",
        "Data Modelling",
      ],
      deliverables: [
        "Power BI Model (.pbix)",
        "gdb041.sql & gdb056.sql",
        "Interactive HTML Showcase",
      ],
      metrics: [
        "1.8M+ Records",
        "$3.74B Net Sales",
        "38.08% Gross Margin",
        "80.5% Forecast Accuracy",
      ],
      summary:
        "Unified Power BI suite covering Finance, Sales, Marketing, Supply Chain, and Executive Strategy across FY 2020–2022 with regional Row-Level Security and scheduled refresh.",
      highlights: [
        "Developed dashboards covering finance, sales, marketing and supply chain operations across 1.8M+ records.",
        "Implemented regional row-level security and managed scheduled data refresh and model maintenance.",
      ],
      previewImage: "/images/projects/bi360-home.png",
      featured: true,
    },
    {
      slug: "saas-pipeline-conversion",
      title: "SaaS Pipeline Conversion Analysis",
      subtitle: "TechnoServe B2B Funnel & Issue Tree Diagnostics",
      category: "Business Analysis",
      organization: "Hypothesis Testing · upGrad Campus x PwC India",
      stack: [
        "Hypothesis Testing",
        "Issue Tree",
        "Power BI",
        "Excel",
        "Root Cause Analysis",
      ],
      deliverables: [
        "Saas Unguided Project.pdf",
        "Saas Project Excel Model.xlsx",
        "Power BI Overview",
      ],
      metrics: [
        "78.03K Deals",
        "22.59% Win Rate",
        "27.6% Enterprise Sellers",
        "4–5x Returning Lift",
      ],
      summary:
        "Investigated TechnoServe's conversion drop from 35% to 25% across 78,025 B2B deals using an Issue Tree across sales medium, returning clients, deal size, tech stack, and city.",
      highlights: [
        "Isolated Enterprise Sellers (27.6% win rate) vs. Online Leads (6.5%) and returning-client conversion (61.7%–82.6% vs. 17.3% new).",
        "Formulated pricing, channel reallocation, and competitive intelligence recommendations in an executive deck and Power BI model.",
      ],
      githubUrl: "https://github.com/mrraj1807-max/saas_project",
      featured: true,
    },
    {
      slug: "imdb-rating-sql",
      title: "RSVP Movies: Reading the IMDB Data",
      subtitle: "Relational SQL Analysis of 7,997 Global Releases (2017–2019)",
      category: "SQL",
      organization: "SQL · upGrad (Unguided)",
      stack: ["SQL", "MySQL", "SQLite", "CTEs", "Window Functions"],
      deliverables: [
        "IMDB Insights Report (8-page PDF)",
        "SQL Query Script (.sql)",
        "6-Table Relational Schema",
      ],
      metrics: [
        "7,997 Movies",
        "6 Linked Tables",
        "25,735 People",
        "6.21 Drama Avg",
      ],
      summary:
        "Analysed 7,997 movies across 6 IMDB tables to advise RSVP Movies on genre strategy, optimal runtime (105–110 min), casting shortlists, and production studio selection.",
      highlights: [
        "Proved Drama leads both volume (4,285 tags) and rating (6.21 avg) while auditing missing gross-income bias across 3,724 smaller titles.",
        "Delivered segmented casting picks: James Mangold (4 films ≥ 8.0), Mammootty (8), Vijay Sethupathi (8.42 India), and Taapsee Pannu (7.74 Hindi).",
      ],
      githubUrl: "https://github.com/mrraj1807-max/imdb_rating_project",
    },
    {
      slug: "excel-sales-analysis",
      title: "AtliQ Sales & P&L Excel Analysis",
      subtitle: "Country-Wise P&L, Monthly Margins & Customer Reporting",
      category: "Excel",
      organization: "Advanced Excel · Power Query & Power Pivot",
      stack: [
        "Advanced Excel",
        "Power Query",
        "Power Pivot",
        "DAX",
        "Pivot Tables",
      ],
      deliverables: [
        "Atliq Sales Analysis.xlsx",
        "Country-Wise & Monthly P&L PDFs",
        "Customer & Market Reports",
      ],
      metrics: [
        "4 Executive PDFs",
        "Country-Wise P&L",
        "Monthly P&L",
        "2021 Targets",
      ],
      summary:
        "Built a refreshable Excel financial and sales reporting suite powered by Power Query, Power Pivot DAX measures, and ns_targets_2021 benchmarks.",
      highlights: [
        "Generated Country-Wise P&L, Monthly P&L, Customer Performance, and Market-Based Performance executive PDF reports.",
        "Eliminated manual spreadsheet consolidation using Power Query transformations and relational Pivot Tables.",
      ],
    },
    {
      slug: "movie-python-eda",
      title: "Movie Financial & Rating EDA",
      subtitle: "Data Cleaning, Profitability & IMDb Top 250 Analysis in Python",
      category: "Python",
      organization: "Python · upGrad (Unguided)",
      stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      deliverables: [
        "Jupyter Notebook (.ipynb)",
        "51 Analytical Cells",
        "Visual EDA Charts",
      ],
      metrics: [
        "5,043 Raw Movies",
        "77% Rows Retained",
        "IMDb Top 250",
        "Top 10 Profit",
      ],
      summary:
        "Cleaned 5,043 movie records in Pandas, normalized budget and gross to $M, and uncovered top-profiting films, elite directors, and high-grossing genre pairs.",
      highlights: [
        "Executed multi-stage null auditing, column pruning, and deduplication while retaining ~77% clean records.",
        "Extracted IMDb Top 250 (>25,000 votes), top directors (Damien Chazelle), Family + Sci-Fi top grossing pair, and actor review benchmarks.",
      ],
      githubUrl: "https://github.com/mrraj1807-max/movie_assiment",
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
      id: "upgrad-pwc-ba",
      title: "Professional Certificate Program in Business Analytics & Consulting",
      issuer: "upGrad Campus in association with PwC Academy (PwC India)",
      issuedDate: "29 Nov 2026",
      category: "Analytics & BI",
      skills: ["Business Analysis", "Issue Trees", "Hypothesis Testing", "Consulting"],
      verifyUrl:
        "https://upgradcampus.certificate.givemycertificate.com/c/41bc5a11-867c-4da2-8e39-71c30dfa75cd",
      image: "/images/certificates/upgrad-pwc.png",
    },
    {
      id: "google-ai-coursera",
      title: "Google AI Professional Certificate (7 Courses)",
      issuer: "Google · Coursera",
      issuedDate: "22 Feb 2026",
      credentialId: "M74G2JNI4AAM",
      category: "AI & GenAI",
      skills: [
        "AI Fundamentals",
        "AI for Data Analysis",
        "Prompt Engineering",
        "App Building",
      ],
      verifyUrl:
        "https://www.coursera.org/account/accomplishments/professional-cert/certificate/M74G2JNI4AAM",
      image: "/images/certificates/google-ai-coursera.png",
    },
    {
      id: "ibm-cognitive-class",
      title: "Data Analyst: Career Preparation",
      issuer: "IBM Skills Network · Cognitive Class",
      issuedDate: "06 Jul 2026",
      credentialId: "3cfe7ebf-4931-4191-8c5a-fe90afe7ed07",
      category: "Python & SQL",
      skills: ["SQL & Relational DBs", "Tableau", "Python for Data Science", "Data Wrangling"],
      verifyUrl:
        "https://cognitiveclass.ai/certificates/3cfe7ebf-4931-4191-8c5a-fe90afe7ed07",
      image: "/images/certificates/cognitive-class.png",
    },
    {
      id: "tata-forage-genai",
      title: "GenAI Powered Data Analytics Job Simulation",
      issuer: "Tata · Forage",
      issuedDate: "22 Jun 2026",
      credentialId: "TxhKxiDBznueaatxJ",
      category: "AI & GenAI",
      skills: [
        "Risk Profiling EDA",
        "Delinquency Prediction with AI",
        "Data Storytelling",
      ],
      verifyUrl:
        "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_69dbcf7899f39ae99c2f806c_1782122556332_completion_certificate.pdf",
      image: "/images/certificates/tata-forage.png",
    },
    {
      id: "cisco-credly-da",
      title: "Data Analytics Essentials",
      issuer: "Cisco · Credly",
      issuedDate: "13 Aug 2026",
      credentialId: "4b3dcd5f-35ab-4552-aa00-1de28e771dd0",
      category: "Analytics & BI",
      skills: ["Excel", "SQL", "Tableau", "Statistical Analysis"],
      verifyUrl:
        "https://www.credly.com/badges/4b3dcd5f-35ab-4552-aa00-1de28e771dd0/linked_in_profile",
      image: "/images/certificates/cisco-data-analytics.png",
      isBadge: true,
    },
    {
      id: "google-analytics-skillshop",
      title: "Google Analytics Certification (2026)",
      issuer: "Google Skillshop · Accredible",
      issuedDate: "12 Aug 2026 (Valid thru Aug 2027)",
      credentialId: "191255971",
      category: "Analytics & BI",
      skills: ["Google Analytics", "Measurement", "Actionable Insights"],
      verifyUrl:
        "https://skillshop.credential.net/2822d7fd-dcb6-4bea-b3c7-9211612cef79#acc.LQOJjRMk",
      image: "/images/certificates/google-analytics-skillshop.png",
      isBadge: true,
    },
    {
      id: "iit-roorkee-python",
      title: "Python for Data Analytics (20-Hour Self-Paced Course)",
      issuer: "Electronics & ICT Academy, IIT Roorkee",
      issuedDate: "20 Jun 2026",
      credentialId: "EICTIITR-SPC-PYDA-26-15",
      category: "Python & SQL",
      skills: ["Python", "Data Analytics", "Pandas & NumPy"],
      image: "/images/certificates/iit-roorkee-python.jpg",
    },
  ] satisfies CertificationItem[],
};
