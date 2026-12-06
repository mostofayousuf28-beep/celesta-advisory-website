export type Service = {
  slug: string;
  name: string;
  short: string;
  audience: string;
  heroTitle: string;
  heroAccent: string;
  heroLead: string;
  problemsTitle: string;
  problems: { title: string; body: string }[];
  offerings: { title: string; body: string; points: string[] }[];
  outcomes: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
  icon: "rocket" | "store" | "building" | "landmark";
};

export const services: Service[] = [
  {
    slug: "startups-ventures",
    name: "Startups & Ventures",
    short: "Business readiness, investor materials and fundraising support for founders raising angel, seed or venture capital.",
    audience: "Early-stage founders preparing to raise angel, seed or venture capital.",
    heroTitle: "Strategic advisory for startup growth and",
    heroAccent: "fundraising.",
    heroLead:
      "We help founders shape the business, get investor-ready and set up the financial systems that carry a company from first cheque to sustainable growth.",
    problemsTitle: "Great products still get passed over.",
    problems: [
      { title: "Idea without a model", body: "A strong idea that hasn't yet become a clear strategy, business model and go-to-market plan." },
      { title: "Numbers that don't hold up", body: "Financials and assumptions that fall apart the moment an investor starts asking questions." },
      { title: "Launch, then what?", body: "No defined path from launch to traction, and no plan for the next round." },
    ],
    offerings: [
      {
        title: "Business Readiness",
        body: "Turn an idea into a business that can be explained, tested and funded.",
        points: ["Idea validation with primary research", "Value proposition & business model", "Go-to-market strategy and MVP scoping", "Launch and growth roadmap"],
      },
      {
        title: "Fundraising Support",
        body: "Positioning, narrative and materials built around what investors actually look for.",
        points: ["Market research & TAM / SAM / SOM", "Scenario-based financial model", "Business plan, teaser and pitch deck", "Investor journey map"],
      },
      {
        title: "Fundraise Continuum",
        body: "Guidance that doesn't end at the first round.",
        points: ["Investor engagement and follow-ups", "Pitch rehearsals", "Materials refreshed for new investor segments", "Readiness for future rounds"],
      },
      {
        title: "Virtual CFO",
        body: "Senior finance support without a full-time hire.",
        points: ["Budgeting and cash flow management", "Monthly performance reporting", "Unit economics tracking", "Board and investor updates"],
      },
    ],
    outcomes: ["Investor-ready story and materials", "Defensible financial model", "Validated market insight", "A clear growth roadmap"],
    deliverables: ["Market Research Report", "Financial Model (3 scenarios)", "Investor Journey Map", "Business Plan", "Investment Teaser", "Investor Pitch Deck"],
    faqs: [
      { q: "Do you help with idea validation and the value proposition?", a: "Yes. We run primary market research and surveys to test the idea, then define the value proposition and business model before anything goes in front of investors." },
      { q: "What kind of financial model do you build?", a: "Detailed, scenario-based models (pessimistic, moderate, optimistic) covering revenue streams, costs, unit economics and cash flow. They are built to be used for internal planning as well as for investors." },
      { q: "Can you work on our existing pitch deck?", a: "Yes. We can build investor materials from scratch or sharpen what you already have: narrative, structure, numbers and design." },
      { q: "Do you stay involved after the raise?", a: "Many founders keep us on as an ongoing thinking partner through execution, early performance tracking and preparation for the next round." },
    ],
    icon: "rocket",
  },
  {
    slug: "small-medium-businesses",
    name: "Small & Medium Businesses",
    short: "Process design, outsourced finance operations, growth funding and market expansion research for growing businesses.",
    audience: "Growing small and medium businesses that are ready to operate with more structure.",
    heroTitle: "Helping businesses operate efficiently and",
    heroAccent: "scale sustainably.",
    heroLead:
      "Structure, systems and financial visibility so owners spend less time firefighting and more time growing the business.",
    problemsTitle: "Operations that don't scale hold growth back.",
    problems: [
      { title: "Unstructured processes", body: "Work depends on a few people, responsibilities are unclear and nothing is written down." },
      { title: "Limited financial visibility", body: "Decisions are made without timely numbers, so cash surprises keep happening." },
      { title: "Growth that stalls", body: "Expansion opportunities are missed because there's no time, data or plan to pursue them." },
    ],
    offerings: [
      {
        title: "Business Process Outsourcing",
        body: "Reliable finance and compliance operations, handled for you.",
        points: ["Accounting & bookkeeping", "Payroll processing", "Tax advisory & compliance", "Audit & assurance support"],
      },
      {
        title: "Operational Process Design",
        body: "Workflows and SOPs that let the business run without constant supervision.",
        points: ["Process mapping & bottleneck review", "Standard operating procedures", "Roles and responsibilities", "Operating framework for scale"],
      },
      {
        title: "Fundraising Support",
        body: "Debt or equity, prepared properly.",
        points: ["Financial projections", "Investor and lender documents", "Debt vs. equity strategy", "Deal readiness"],
      },
      {
        title: "Market Expansion Research",
        body: "Evidence before you enter a new market or launch a new product.",
        points: ["Market size & demand", "Customer and competitor analysis", "Entry strategy", "Launch plan"],
      },
    ],
    outcomes: ["Better operational control", "Clear financial insight", "Improved process efficiency", "A defined growth strategy"],
    deliverables: ["Process maps & SOP library", "Monthly management accounts", "Budget & cash flow system", "Market expansion report", "Funding documents"],
    faqs: [
      { q: "How do you keep accounting accurate and compliant?", a: "Standardised processes, internal checks and regular reviews, so books are reliable and filings go out on time." },
      { q: "Will process changes disrupt the business?", a: "No. We study current workflows first and roll out improvements in phases, so day-to-day operations keep running." },
      { q: "What if we need a specialist?", a: "We bring in subject-matter experts from our advisor network when an engagement needs them." },
      { q: "How do you evaluate a new market?", a: "Through research on market size, customer segments, competition and demand, turned into a clear go / no-go and entry plan." },
    ],
    icon: "store",
  },
  {
    slug: "enterprises-corporations",
    name: "Enterprises & Corporations",
    short: "Digital transformation, AI & data strategy, efficiency analysis and managed operations for established organisations.",
    audience: "Established enterprises and corporations modernising systems, data and operations.",
    heroTitle: "Driving digital transformation and",
    heroAccent: "operational excellence.",
    heroLead:
      "We help large organisations modernise legacy systems, turn data into decisions and remove the inefficiencies that quietly cap performance.",
    problemsTitle: "Failing to evolve quietly limits long-term growth.",
    problems: [
      { title: "Legacy systems", body: "Old tools and disconnected systems slow operations and frustrate customers." },
      { title: "Data that doesn't decide", body: "Plenty of data is collected, but very little of it drives decisions." },
      { title: "Hidden inefficiency", body: "Manual work and duplicated effort limit performance at scale." },
    ],
    offerings: [
      {
        title: "Digital Transformation",
        body: "Strategy and implementation to modernise how the organisation works.",
        points: ["Current-state assessment", "Transformation roadmap", "Customer experience redesign", "Implementation oversight"],
      },
      {
        title: "AI & Data Solutions",
        body: "Data structured into insight, and AI applied where it moves a metric.",
        points: ["Data integration & reporting", "Dashboards and KPIs", "AI use-case prioritisation", "Automation of routine work"],
      },
      {
        title: "Efficiency Analysis",
        body: "A clear diagnosis of where time and money are being lost.",
        points: ["Workflow and process review", "Metric baselining", "Targeted recommendations", "Improvement tracking"],
      },
      {
        title: "Managed Operations (BPO)",
        body: "Financial, operational and analytical processes run through structured systems.",
        points: ["Finance operations", "Operational reporting", "Analytics support", "Reduced internal workload"],
      },
    ],
    outcomes: ["Integrated digital systems", "Data-driven decision making", "Optimised operational efficiency", "Scalable business processes"],
    deliverables: ["Transformation roadmap", "Data & AI strategy", "Efficiency diagnostic report", "KPI dashboard framework", "Implementation plan"],
    faqs: [
      { q: "How do you prioritise transformation initiatives?", a: "We assess current systems against business goals, then rank initiatives by feasibility, business value and strategic fit." },
      { q: "Can you integrate data from multiple systems?", a: "Yes. We consolidate sources into a unified, structured layer for consistent reporting and near real-time visibility." },
      { q: "How do you find operational inefficiencies?", a: "Detailed reviews of workflows, processes and metrics, followed by targeted, prioritised recommendations." },
      { q: "How is the impact of AI and data work measured?", a: "Every solution is tied to a business objective, with success metrics agreed before work begins." },
    ],
    icon: "building",
  },
  {
    slug: "government-development-organizations",
    name: "Government & Development Organizations",
    short: "Policy research, impact assessment, field research and digital systems for public institutions and development partners.",
    audience: "Government bodies, development organisations and NGOs delivering programmes at scale.",
    heroTitle: "Strengthening policy, programmes and",
    heroAccent: "public service delivery.",
    heroLead:
      "Research and advisory that gives public institutions reliable evidence, measurable impact and data systems that improve how services are delivered.",
    problemsTitle: "Limited data and insight reduce effectiveness.",
    problems: [
      { title: "Decisions without evidence", body: "Policy and programme choices are made without reliable, timely data." },
      { title: "Impact that isn't measured", body: "Programme outcomes aren't tracked clearly, so success is hard to prove or improve." },
      { title: "Data left unused", body: "Information is collected in the field but rarely analysed or acted on." },
    ],
    offerings: [
      {
        title: "Policy Research",
        body: "Evidence-based analysis for policy design and strategic planning.",
        points: ["Policy and landscape analysis", "Stakeholder consultation", "Options appraisal", "Recommendations & briefs"],
      },
      {
        title: "Impact Assessment",
        body: "Frameworks that measure whether a programme is working.",
        points: ["M&E framework design", "Outcome indicators", "Baseline / midline / endline", "Impact reporting"],
      },
      {
        title: "Social Research",
        body: "Quantitative and qualitative field research done properly.",
        points: ["Survey design & fieldwork", "Interviews and FGDs", "Validated tools", "Analysis and dissemination"],
      },
      {
        title: "Digital Transformation",
        body: "Data systems that improve service delivery and monitoring.",
        points: ["Digital data collection", "Real-time monitoring dashboards", "Process digitisation", "Capacity building"],
      },
    ],
    outcomes: ["Reliable research evidence", "Clear M&E frameworks", "Actionable impact insight", "Integrated data systems"],
    deliverables: ["Research report & policy brief", "M&E framework", "Baseline / endline study", "Monitoring dashboard", "Data system roadmap"],
    faqs: [
      { q: "How do you ensure research quality?", a: "Structured methods, defined frameworks, validated sources and quality checks at every stage of data collection and analysis." },
      { q: "How do you evaluate programme impact?", a: "With mixed methods (quantitative and qualitative), including baseline, midline and endline studies against agreed outcome indicators." },
      { q: "Do you run field data collection?", a: "Yes. We design surveys, interviews and field studies using standardised, validated tools." },
      { q: "What do digital solutions add?", a: "Better data collection and analysis, real-time insight and monitoring, and more efficient service delivery." },
    ],
    icon: "landmark",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const capabilities = [
  {
    title: "Launch & raise",
    body: "Business readiness and fundraising support: market research, financial models and investor materials that hold up to scrutiny.",
    tags: ["Business Readiness", "Fundraising", "Virtual CFO"],
  },
  {
    title: "Operate & scale",
    body: "Process design and outsourced finance operations that give growing businesses control, visibility and room to scale.",
    tags: ["Process Design", "BPO", "Market Expansion"],
  },
  {
    title: "Transform with data",
    body: "Digital transformation, AI & data strategy and efficiency analysis that turn systems and data into better decisions.",
    tags: ["Digital Transformation", "AI & Data", "Efficiency"],
  },
];

export const processSteps = [
  { n: "01", title: "Discovery call", body: "A focused conversation about where you are, where you want to go and what's in the way." },
  { n: "02", title: "Assessment & mapping", body: "An in-depth review of needs, gaps and priorities across strategy, operations and finance." },
  { n: "03", title: "Scope & plan", body: "A defined scope, approach and execution plan, so everyone knows what will be delivered and when." },
  { n: "04", title: "Execute & support", body: "We deliver, track progress and refine alongside your team, and stay on as a partner where it helps." },
];

export const values = [
  { title: "Transparent", body: "Honest communication and clear recommendations. No vague strategies and no gimmicks." },
  { title: "Empathetic", body: "Every business is different. We tailor the approach to your context, team and constraints." },
  { title: "Insightful", body: "Recommendations grounded in research, data and real market understanding." },
  { title: "Partner-driven", body: "We work alongside your team for the long term. We don't just advise, we co-create." },
];
