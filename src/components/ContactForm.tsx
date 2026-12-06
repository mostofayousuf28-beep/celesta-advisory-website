"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { services } from "@/content/services";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", topic: services[0].name, message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (sent) {
    return (
      <div className="flex h-full flex-col justify-center py-10">
        <p className="text-[28px] font-medium tracking-[-0.03em]">Thank you, {form.name.split(" ")[0] || "there"}.</p>
        <p className="mt-3 text-[16px] text-muted">
          Your email app should have opened with your message. Hit send and we&apos;ll reply within one business day.
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 self-start text-[15px] font-medium text-accent">
          Edit message
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nTopic: ${form.topic}\n\n${form.message}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${form.topic}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name">
          <input required className="field" value={form.name} onChange={set("name")} autoComplete="name" />
        </Field>
        <Field label="Work email">
          <input required type="email" className="field" value={form.email} onChange={set("email")} autoComplete="email" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company">
          <input className="field" value={form.company} onChange={set("company")} autoComplete="organization" />
        </Field>
        <Field label="I'm looking for help with">
          <select className="field" value={form.topic} onChange={set("topic")}>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Fundraising</option>
            <option>Something else</option>
          </select>
        </Field>
      </div>
      <Field label="Tell us a bit more">
        <textarea required rows={5} className="field resize-y" value={form.message} onChange={set("message")} placeholder="Where are you now, and where do you want to be?" />
      </Field>
      <button type="submit" className="justify-self-start rounded-xl bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-accent-hover">
        Send message
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-[14px] font-medium">{label}</span>
      {children}
    </label>
  );
}
