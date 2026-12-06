export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  sections: { heading?: string; paragraphs?: string[]; bullets?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "pitch-deck-design-investors-read",
    title: "How to design a pitch deck investors will actually read",
    excerpt: "Investors skim decks in minutes. Here's how to structure and design one that gets read to the last slide.",
    category: "Fundraising",
    date: "2025-02-24",
    readTime: "4 min read",
    author: "Celesta Advisory",
    sections: [
      {
        paragraphs: [
          "Most investors spend only a few minutes on a pitch deck before deciding whether to take a meeting. That isn't much time, so the deck has to do its job quickly: make the opportunity obvious and make it easy to say yes to a conversation.",
        ],
      },
      {
        heading: "Lead with the problem, not the product",
        paragraphs: [
          "Founders love their product, so decks often open with features. Investors care first about the pain: who has it, how often, and what it costs them. Frame the opening around that problem and a concrete outcome, and the product becomes the obvious answer rather than a list of capabilities.",
        ],
      },
      {
        heading: "Use the structure investors expect",
        paragraphs: ["A familiar order lets investors find what they're looking for without effort. A reliable sequence is:"],
        bullets: ["Cover", "Problem", "Solution", "Market", "Product", "Business model", "Go-to-market", "Traction", "Team", "Financials", "The ask"],
      },
      {
        heading: "Design for skimming",
        paragraphs: [
          "Treat each slide like a billboard: one idea, large type, a chart or visual instead of a paragraph, and two or three brand colours at most. If a slide can't be understood in about five seconds, it's carrying too much.",
        ],
      },
      {
        heading: "Show momentum and explain why now",
        paragraphs: [
          "Traction is the most persuasive slide in the deck: revenue, active users, customer logos or pilots. Pre-revenue companies can show prototype validation or waitlist growth. Pair it with timing: the market shift, regulation or technology change that makes this the right moment.",
        ],
      },
      {
        heading: "Make the ask specific",
        paragraphs: [
          "Close with exactly how much you're raising, what the money will be used for and which milestones it gets you to. “Raising to accelerate growth” says nothing. A specific amount tied to specific outcomes signals a founder who knows the plan.",
        ],
      },
      {
        heading: "Precision over polish",
        paragraphs: [
          "A beautiful deck won't rescue weak thinking. Investors are looking for evidence that you understand your market, know your numbers, communicate clearly and respect their time. Get those right and the design only has to stay out of the way.",
        ],
      },
    ],
  },
  {
    slug: "startup-fundraising-checklist",
    title: "The startup fundraising checklist: what investors expect",
    excerpt: "Investors fund preparedness, not just potential. The five documents every founder should have ready before the first meeting.",
    category: "Fundraising",
    date: "2025-02-08",
    readTime: "6 min read",
    author: "Aysha Sobhan, Business Consultant",
    sections: [
      {
        paragraphs: [
          "Plenty of founders with a working MVP and interested investors still walk away without a cheque. Usually the product isn't the problem. The business case isn't ready. Investors fund preparedness, not just potential.",
        ],
      },
      {
        heading: "What investors are really evaluating",
        bullets: [
          "Is the market large and growing?",
          "Can this team execute?",
          "Is there a scalable path to revenue and profit?",
          "Are the financial assumptions defensible?",
          "Is the funding structure attractive?",
        ],
      },
      {
        heading: "1. A financial model",
        paragraphs: [
          "Assumption-driven revenue forecasts, customer acquisition cost, burn rate and runway, full financial statements, unit economics, a hiring plan, and a valuation rationale with projected returns.",
        ],
      },
      {
        heading: "2. An investment strategy & roadmap",
        paragraphs: [
          "The funding vehicle (equity, SAFE or convertible note), tranches and timelines, cap table and dilution scenarios, milestone-linked use of funds, exit options and the expected return horizon.",
        ],
      },
      {
        heading: "3. A business plan",
        paragraphs: [
          "Vision and objectives, market and customer analysis, competition, go-to-market, pricing and revenue model, operational milestones and capital expenditure.",
        ],
      },
      {
        heading: "4. An investment teaser",
        paragraphs: [
          "A single page an investor can read in two minutes: company overview, problem and solution, market snapshot, traction, the raise and use of funds, and a clear next step.",
        ],
      },
      {
        heading: "5. A pitch deck",
        paragraphs: [
          "One cohesive story: problem and solution with a demo, market sizing (TAM, SAM, SOM), business model, traction, go-to-market, team, financial snapshot and the ask.",
        ],
      },
      {
        heading: "Red flags to avoid",
        bullets: [
          "Cold outreach with no teaser",
          "Vague use of funds",
          "Optimistic projections with nothing behind them",
          "No valuation or return logic",
          "Ignoring obvious market risks",
        ],
      },
      {
        paragraphs: [
          "Preparation builds confidence, on both sides of the table. Get these five pieces right before the first meeting and the conversation moves from “is this real?” to “how do we get involved?”.",
        ],
      },
    ],
  },
  {
    slug: "runway-burn-rate-explained",
    title: "Runway and burn rate, explained in five minutes",
    excerpt: "Two numbers every founder should know by heart, how to calculate them, and what to do when they look wrong.",
    category: "Finance",
    date: "2026-11-18",
    readTime: "5 min read",
    author: "Celesta Advisory",
    sections: [
      {
        paragraphs: [
          "If you only track two financial numbers, make them burn rate and runway. Together they tell you how long the company can survive on the cash it has, and therefore how much time you have to hit the next milestone or raise.",
        ],
      },
      {
        heading: "Burn rate",
        paragraphs: [
          "Gross burn is everything you spend in a month. Net burn is what you spend minus what you earn. Net burn is the number that matters for survival: it's how fast the bank balance actually goes down.",
        ],
      },
      {
        heading: "Runway",
        paragraphs: [
          "Runway is cash in the bank divided by net monthly burn. ৳60 lakh in the bank with a net burn of ৳5 lakh a month means 12 months of runway. If revenue is growing, real runway is longer, which is why a month-by-month forecast beats a single division.",
        ],
      },
      {
        heading: "How much runway is enough?",
        bullets: [
          "Under 6 months: act now. Cut costs or start raising immediately.",
          "6–12 months: start fundraising preparation; rounds take longer than planned.",
          "18+ months: room to focus on growth and raise from strength.",
        ],
      },
      {
        heading: "Levers that move the numbers",
        bullets: [
          "Raise prices or improve gross margin before cutting growth spend",
          "Shift fixed costs to variable where possible",
          "Time hires to milestones, not to the calendar",
          "Collect receivables faster",
        ],
      },
      {
        paragraphs: [
          "Our free P&L Calculator and Cash Flow Forecaster work out both numbers in seconds. Try them with your own figures, and book a call if the answer worries you.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
