"use client";

import { useCallback, useEffect, useState } from "react";
import { Panel } from "./kit";
import { site } from "@/lib/site";

const industries: Record<string, { problems: string[]; solutions: string[] }> = {
  Fintech: {
    problems: ["small shops can't prove income to get a loan", "freelancers lose money on foreign payouts", "families can't track shared household spending", "SMEs wait 60+ days to get invoices paid"],
    solutions: ["a cash-flow-based credit score built from mobile wallet data", "a payout wallet with transparent FX and instant local withdrawal", "a shared budgeting app with bKash/Nagad sync", "invoice financing that pays out within 48 hours"],
  },
  Healthtech: {
    problems: ["patients outside Dhaka can't reach specialists", "pharmacies run out of fast-moving medicines", "diabetic patients forget daily checks", "clinics still keep records on paper"],
    solutions: ["a tele-consultation network with local pharmacy pick-up", "demand forecasting and auto-reordering for pharmacies", "a WhatsApp-based care companion with family alerts", "a lightweight EMR that works offline"],
  },
  Edtech: {
    problems: ["students can't afford quality exam prep", "graduates lack job-ready digital skills", "parents can't see how their kids are progressing", "teachers spend hours on grading"],
    solutions: ["bite-sized exam prep with AI-generated practice tests", "cohort-based bootcamps with job placement guarantees", "a weekly progress report sent to parents by SMS", "AI-assisted grading for handwritten scripts"],
  },
  Agritech: {
    problems: ["farmers sell through too many middlemen", "crops spoil between farm and market", "farmers can't predict pest outbreaks", "smallholders can't access fair credit"],
    solutions: ["a direct farm-to-retailer marketplace", "shared cold-storage hubs booked by the crate", "SMS pest alerts based on weather and satellite data", "input financing repaid at harvest"],
  },
  "Retail & commerce": {
    problems: ["F-commerce sellers drown in Messenger orders", "small brands can't afford a warehouse", "returns eat into online margins", "local stores can't compete on delivery speed"],
    solutions: ["an AI assistant that takes orders inside Messenger", "pay-per-parcel micro-fulfilment", "a returns-prediction score at checkout", "a 2-hour delivery network for neighbourhood stores"],
  },
  "Climate & energy": {
    problems: ["factories don't know their real energy waste", "rooftop solar is hard to finance", "plastic waste has no organised collection", "buyers demand carbon data from suppliers"],
    solutions: ["IoT energy audits sold as a subscription", "pay-as-you-save rooftop solar", "a reverse-logistics app that pays households for recyclables", "a carbon reporting tool for RMG exporters"],
  },
  "Logistics & mobility": {
    problems: ["trucks run empty on return trips", "SMEs can't track their deliveries", "riders lose hours waiting at restaurants", "inter-district parcels take too long"],
    solutions: ["a backhaul load-matching marketplace", "plug-and-play delivery tracking for SMEs", "order-ready predictions for delivery platforms", "a hub-and-spoke parcel network along highway bus routes"],
  },
};

const customers = ["SMEs", "Gen Z", "Enterprises", "Rural households", "Freelancers", "Government & NGOs"];
const models = [
  "Monthly SaaS subscription",
  "Commission per transaction",
  "Freemium with paid upgrades",
  "Marketplace take rate",
  "B2B licence plus implementation fee",
  "Pay-per-use pricing",
];
const tests = [
  "Interview 15 potential customers this week and ask how they solve it today.",
  "Run a landing page with a waitlist and ৳5,000 of targeted ads.",
  "Do it manually for 5 customers before writing any code.",
  "Pre-sell to 3 customers. A deposit is the strongest validation.",
  "Build a clickable prototype in Figma and watch 10 people use it.",
];

const lc = (x: string) => (/^[A-Z]{2}|^Gen Z/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1));
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

type Idea = { industry: string; problem: string; solution: string; customer: string; model: string; test: string; name: string };

const nameParts = ["Nova", "Setu", "Pathway", "Kona", "Bazaar", "Lumen", "Dhara", "Shikha", "Taka", "Orbit", "Mela", "Prism"];
const nameSuffix = ["ly", "hub", "go", "base", "flow", "pay", "desk", "link"];

function makeIdea(industry: string, customer: string): Idea {
  const ind = industry === "Any" ? pick(Object.keys(industries)) : industry;
  const d = industries[ind];
  const idx = Math.floor(Math.random() * d.problems.length);
  return {
    industry: ind,
    problem: d.problems[idx],
    solution: d.solutions[idx],
    customer: customer === "Any" ? pick(customers) : customer,
    model: pick(models),
    test: pick(tests),
    name: pick(nameParts) + pick(nameSuffix),
  };
}

export function IdeaGenerator() {
  const [industry, setIndustry] = useState("Any");
  const [customer, setCustomer] = useState("Any");
  const [idea, setIdea] = useState<Idea | null>(null);
  const [saved, setSaved] = useState<Idea[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    setIdea(makeIdea(industry, customer));
    setCopied(false);
  }, [industry, customer]);

  useEffect(() => {
    setIdea(makeIdea("Any", "Any"));
  }, []);

  const text = idea
    ? `${idea.name}: ${idea.solution} for ${lc(idea.customer)}.\nProblem: ${idea.problem}.\nRevenue model: ${idea.model}.\nFirst test: ${idea.test}`
    : "";

  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <Panel title="Set the direction">
        <div className="grid gap-5">
          <div className="grid gap-1.5">
            <label htmlFor="ind" className="text-[13.5px] text-muted">
              Industry
            </label>
            <select id="ind" className="field" value={industry} onChange={(e) => setIndustry(e.target.value)}>
              <option>Any</option>
              {Object.keys(industries).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="cus" className="text-[13.5px] text-muted">
              Who pays
            </label>
            <select id="cus" className="field" value={customer} onChange={(e) => setCustomer(e.target.value)}>
              <option>Any</option>
              {customers.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <button type="button" onClick={generate} className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[16px] font-medium text-on-accent transition-colors hover:bg-accent-hover">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
            </svg>
            Generate idea
          </button>
          {saved.length > 0 && (
            <div>
              <p className="text-[13px] text-muted">Saved ideas</p>
              <ul className="mt-2 space-y-2">
                {saved.map((s, i) => (
                  <li key={i} className="rounded-xl border border-line bg-surface-2/60 px-3.5 py-2.5 text-[14px]">
                    <span className="font-medium">{s.name}</span>: <span className="text-muted">{s.solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Panel>

      <div className="relative overflow-hidden rounded-2xl bg-[#1a0b1b] p-7 text-white sm:p-9" aria-live="polite">
        <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[#993b86] opacity-60 blur-3xl" aria-hidden="true" />
        {idea && (
          <div className="relative" key={idea.name + idea.problem}>
            <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
              <span className="rounded-full bg-white/10 px-3 py-1">{idea.industry}</span>
              <span className="rounded-full bg-white/10 px-3 py-1">For {idea.customer}</span>
            </div>
            <p className="mt-6 text-[14px] text-white/60">Working name</p>
            <p className="text-[40px] leading-none font-medium tracking-[-0.04em]">{idea.name}</p>
            <p className="mt-5 text-[22px] leading-snug tracking-[-0.02em]">
              {idea.solution.charAt(0).toUpperCase() + idea.solution.slice(1)} for {lc(idea.customer)}.
            </p>
            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white/[0.06] p-4">
                <dt className="text-[12.5px] text-white/60">The problem</dt>
                <dd className="mt-1 text-[15px]">{idea.problem.charAt(0).toUpperCase() + idea.problem.slice(1)}.</dd>
              </div>
              <div className="rounded-xl bg-white/[0.06] p-4">
                <dt className="text-[12.5px] text-white/60">How it makes money</dt>
                <dd className="mt-1 text-[15px]">{idea.model}</dd>
              </div>
              <div className="rounded-xl bg-white/[0.06] p-4 sm:col-span-2">
                <dt className="text-[12.5px] text-white/60">Test it this week</dt>
                <dd className="mt-1 text-[15px]">{idea.test}</dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(text);
                  setCopied(true);
                }}
                className="rounded-xl border border-white/25 px-4 py-2.5 text-[14px] font-medium hover:bg-white/10"
              >
                {copied ? "Copied" : "Copy idea"}
              </button>
              <button type="button" onClick={() => setSaved((s) => [idea, ...s].slice(0, 5))} className="rounded-xl border border-white/25 px-4 py-2.5 text-[14px] font-medium hover:bg-white/10">
                Save
              </button>
              <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-4 py-2.5 text-[14px] font-medium text-[#241025]">
                Talk to us about your idea
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
