"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { PROFILE, getWhatsAppHref } from "@/data/portfolio";
import { SERVICES } from "@/data/business";

interface InquiryFormProps {
  defaultService?: string;
}

const TIMELINES = [
  "As soon as possible (1–2 weeks)",
  "This month (2–4 weeks)",
  "Flexible / Exploring scope",
];

const BUDGET_SCOPES = [
  "Custom quote based on scope",
  "Landing page / Website MVP",
  "AI chatbot / Automation workflow",
  "Full Mobile / SaaS MVP",
];

export function InquiryForm({ defaultService = "" }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    defaultService || SERVICES[0]?.shortTitle || ""
  );
  const [budgetScope, setBudgetScope] = useState(BUDGET_SCOPES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMode, setResultMode] = useState<"delivered" | "mailto" | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const formattedText = [
    `Project Inquiry for Bhaskar Reddy × BARMO`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Company / Brand: ${company || "Not specified"}`,
    `Service: ${service}`,
    `Scope: ${budgetScope}`,
    `Timeline: ${timeline}`,
    `Details:\n${message}`,
  ].join("\n");

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `BARMO Project Inquiry — ${service} (${name || "New Inquiry"})`
  )}&body=${encodeURIComponent(formattedText)}`;

  const whatsappHref = getWhatsAppHref(formattedText);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setResultMode(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          service,
          budgetScope,
          timeline,
          message,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "delivered" | "mailto";
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not prepare your inquiry. Please email directly.");
      } else {
        setResultMode(data.mode ?? "mailto");
      }
    } catch {
      setError("Network issue submitting form. You can send via email directly below.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#101012]/90 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_20px_50px_rgba(0,0,0,0.45)] sm:p-8"
      aria-label="BARMO project quote request form"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
          Request a Quote
        </p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          Tell me what you want to build
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
          Share your goal and scope below. Every project receives a direct,
          custom quote based on your exact requirements.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-zinc-300">
          Your name *
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
          />
        </label>

        <label className="block text-xs font-medium text-zinc-300">
          Email address *
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-zinc-300">
          Service needed
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {SERVICES.map((item) => (
              <option key={item.id} value={item.shortTitle}>
                {item.shortTitle}
              </option>
            ))}
            <option value="Custom AI / Software Build">
              Custom AI / Software Build
            </option>
          </select>
        </label>

        <label className="block text-xs font-medium text-zinc-300">
          Business or brand (optional)
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Business / Startup name"
            className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-zinc-300">
          Engagement scope
          <select
            value={budgetScope}
            onChange={(e) => setBudgetScope(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {BUDGET_SCOPES.map((scope) => (
              <option key={scope} value={scope}>
                {scope}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium text-zinc-300">
          Target timeline
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-xs font-medium text-zinc-300">
        Project details *
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What problem are you solving, who uses it, and what features do you need first?"
          className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
        />
      </label>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
        >
          {error}
        </p>
      )}

      {resultMode === "delivered" && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-200"
        >
          Inquiry received! Bhaskar will reply to <strong>{email}</strong> shortly.
        </div>
      )}

      {resultMode === "mailto" && (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-blue-500/35 bg-blue-500/10 p-4 text-xs leading-relaxed text-zinc-200"
        >
          <p>
            Your structured project brief is ready. Click below to send it directly
            to <strong>{PROFILE.email}</strong> or copy it to your clipboard:
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 font-medium text-white transition-colors hover:bg-blue-500"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              Open in Email App
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.15] bg-[#09090B] px-3.5 py-2 font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
                  Brief Copied
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  Copy Brief
                </>
              )}
            </button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.15] bg-[#09090B] px-3.5 py-2 font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
              >
                Send on WhatsApp
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="btn-shine inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(37,99,235,0.32),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 disabled:opacity-60 motion-reduce:transform-none"
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          {submitting ? "Preparing brief..." : "Request Custom Quote"}
        </button>

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#09090B] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
          >
            WhatsApp Business
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-zinc-400" />
          </a>
        )}
      </div>
    </form>
  );
}
