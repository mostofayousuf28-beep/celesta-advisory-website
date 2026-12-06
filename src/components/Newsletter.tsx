"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div className="grid gap-8 rounded-2xl border border-line bg-surface/80 p-8 backdrop-blur-sm sm:p-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 className="text-[28px] leading-tight font-medium tracking-[-0.03em]">Business insights, trends and strategy guides.</h2>
        <p className="mt-3 text-[15.5px] text-muted">One useful email a month. No spam, unsubscribe anytime.</p>
      </div>
      {done ? (
        <p className="rounded-xl bg-accent-soft px-5 py-4 text-[15px] text-fg">Thanks! Your email app should have opened. Send it to complete your subscription.</p>
      ) : (
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Subscribe to Celesta Insights")}&body=${encodeURIComponent(`Please add ${email} to the Celesta Insights newsletter.`)}`;
            setDone(true);
          }}
        >
          <label className="sr-only" htmlFor="nl-email">
            Work email
          </label>
          <input
            id="nl-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="field flex-1"
          />
          <button type="submit" className="rounded-xl bg-accent px-5 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-accent-hover">
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
