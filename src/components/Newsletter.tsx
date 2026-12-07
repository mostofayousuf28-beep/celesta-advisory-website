"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function Newsletter({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div
      className={`relative grid gap-8 overflow-hidden rounded-2xl p-8 sm:p-12 lg:grid-cols-2 lg:items-center ${
        dark ? "bg-[#140b15] text-white" : "border border-line bg-surface/80 backdrop-blur-sm"
      }`}
    >
      {dark && <div aria-hidden="true" className="absolute -top-28 -left-20 h-[380px] w-[380px] rounded-full bg-[#993b86] opacity-45 blur-[110px]" />}
      <div className="relative">
        {dark && <p className="text-[12px] tracking-[0.14em] text-white/55 uppercase">The Celesta brief · monthly</p>}
        <h2 className={`${dark ? "mt-4 text-[34px] sm:text-[42px]" : "text-[28px]"} leading-tight font-medium tracking-[-0.035em]`}>
          {dark ? (
            <>
              Get the next <span className="accent-serif">insight</span> in your inbox.
            </>
          ) : (
            "Business insights, trends and strategy guides."
          )}
        </h2>
        <p className={`mt-3 text-[15.5px] ${dark ? "text-white/65" : "text-muted"}`}>One useful email a month. No spam, unsubscribe anytime.</p>
      </div>
      {done ? (
        <p className={`relative rounded-xl px-5 py-4 text-[15px] ${dark ? "bg-white/10" : "bg-accent-soft text-fg"}`}>Thanks! Your email app should have opened. Send it to complete your subscription.</p>
      ) : (
        <form
          className="relative flex flex-col gap-3 sm:flex-row"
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
            className={`field flex-1 ${dark ? "!border-white/15 !bg-white/10 !text-white placeholder:!text-white/45" : ""}`}
          />
          <button type="submit" className={`rounded-xl px-5 py-3 text-[15px] font-medium transition-colors ${dark ? "bg-white text-[#241025] hover:bg-white/90" : "bg-accent text-on-accent hover:bg-accent-hover"}`}>
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
