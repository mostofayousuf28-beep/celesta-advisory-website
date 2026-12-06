export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  sector: string;
  service: string;
  duration: string;
  headline: { value: string; label: string };
  summary: string;
  challenge: string;
  approach: { title: string; body: string }[];
  deliverables: string[];
  results: string[];
  takeaway: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tipsoi-vision-to-100k-backing",
    client: "Tipsoi",
    title: "Tipsoi's strategic leap: from vision to $100K backing",
    sector: "Biometric workforce management · B2B SaaS",
    service: "Fundraising Support",
    duration: "3.5 months",
    headline: { value: "$100K", label: "Investment secured via Accelerating Asia" },
    summary:
      "An early-stage biometric workforce startup with strong technology needed a sharper story and investor-grade materials to compete for international capital.",
    challenge:
      "Tipsoi's AI-powered attendance and productivity platform was already strong. What the founders needed was help navigating early-stage funding and positioning the company for international investors, with a story that could scale beyond Bangladesh.",
    approach: [
      { title: "Strategy workshops", body: "Repeated sessions with the founders to refine the business model, go-to-market and monetisation approach." },
      { title: "Market research", body: "A report on the biometric workforce space with competitor mapping and TAM / SAM / SOM sizing." },
      { title: "Financial model", body: "Pessimistic, moderate and optimistic scenarios, revised over several rounds as the strategy sharpened." },
      { title: "Investor journey", body: "Investment types, investor personas, capital allocation and exit scenarios mapped out end to end." },
      { title: "Investor materials", body: "Business plan, one-page investment teaser, pitch deck and a strategic growth roadmap." },
    ],
    deliverables: ["Market Research Report", "Financial Model", "Investor Journey Map", "Business Plan", "Investment Teaser", "Pitch Deck", "Growth Roadmap"],
    results: [
      "Accepted into the Accelerating Asia 2025 cohort",
      "Secured $100,000 in investment through the programme",
      "Gained global visibility, mentorship and a base for future rounds",
    ],
    takeaway: "Strong technology became a sharp, scalable story that global investors could say yes to.",
  },
  {
    slug: "fitmate-second-wind",
    client: "FitMate",
    title: "FitMate's second wind: reinventing the narrative to raise bigger",
    sector: "Fitness aggregator · Consumer subscription",
    service: "Fundraising Support",
    duration: "3 months + follow-on engagement",
    headline: { value: "2×", label: "Engagements across a business-model pivot" },
    summary:
      "A gym-aggregator startup pivoted its business model six months after its first raise preparation and needed a completely new investor logic.",
    challenge:
      "Founded by fitness-industry veterans, FitMate offered a single subscription for access to multiple fitness facilities. We first prepared its early-stage investor materials. Around six months later the company changed its business model, and every number and narrative had to be rebuilt for institutional investors.",
    approach: [
      { title: "Pre- and post-pivot workshops", body: "Strategy sessions before and after the pivot to define the new model and how to present it." },
      { title: "Market research, rebuilt", body: "New TAM / SAM / SOM estimates, trend analysis and competitor benchmarking for the new model." },
      { title: "Financial model v2", body: "Three growth scenarios, with a second version delivered to reflect the new strategy." },
      { title: "Investor journey map", body: "Investment type, return expectations and exit strategy aligned to institutional funds." },
      { title: "Institutional-grade materials", body: "Business plan, investment teaser and pitch deck built from scratch for VCs and institutions." },
    ],
    deliverables: ["Market Research Report", "Financial Model (v1 & v2)", "Investor Journey Map", "Business Plan", "Investment Teaser", "Pitch Deck"],
    results: [
      "Raised a significant institutional round after the pivot",
      "Materials built to international standards for VCs and institutional funds",
      "A reusable foundation for future rounds as the company grows",
    ],
    takeaway: "FitMate didn't just pivot. It evolved, and its investor story evolved with it.",
  },
  {
    slug: "lazychat-concept-to-capital",
    client: "LazyChat",
    title: "From concept to capital: LazyChat's investor-ready transformation",
    sector: "AI customer support · Social commerce",
    service: "Fundraising Support + Ongoing Advisory",
    duration: "3 months + ongoing",
    headline: { value: "$50K", label: "Angel investment from a US-based investor" },
    summary:
      "An AI customer-support startup for social-commerce sellers needed investor-grade documentation to raise from US angels.",
    challenge:
      "LazyChat had a strong product and global ambition, but it lacked the documentation and financial modelling that international investors expect, and it had open questions about structure and incorporation for a US raise.",
    approach: [
      { title: "Discovery & strategy", body: "Workshops on product, growth goals and target investors, with a narrative tailored to US angels." },
      { title: "Market research", body: "TAM / SAM / SOM estimates from secondary data, plus competitor benchmarking." },
      { title: "Financial model", body: "Three scenarios covering revenue streams, expenses, unit economics and full financial statements." },
      { title: "Investor readiness", body: "Guidance on US incorporation, investment instruments, investor expectations and legal structuring." },
      { title: "Pitch materials & rehearsal", body: "Business plan, teaser for angels, micro-VCs and accelerators, pitch deck, and pitch rehearsals." },
    ],
    deliverables: ["Market Research Report", "Financial Model", "Investor Journey Map", "Business Plan", "Investment Teaser", "Pitch Deck"],
    results: [
      "Secured $50,000 in angel investment from a US-based investor",
      "Completed full US incorporation",
      "Continues with recurring strategic support toward its Seed round",
    ],
    takeaway: "A strong product with global ambition, given investor-grade clarity.",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
