"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "loading" | "done" | "error";

const interests = [
  "Protocol validators",
  "Dedicated infrastructure",
  "Agentic RPC early access",
  "Protocol partnership",
  "Press & media",
  "Just saying hi",
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [interest, setInterest] = useState<string>(interests[0]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email,
          company: data.get("company"),
          role: data.get("role"),
          interest: data.get("interest"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      if (!res.ok) throw new Error("submit_failed");
      setStatus("done");
      form.reset();
      setInterest(interests[0]);
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 p-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
          Got it — thank you
        </div>
        <h3 className="mt-3 font-display text-2xl tracking-tight">
          Your message just landed on an engineer&apos;s desk.
        </h3>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          We&apos;ll reply within one business day — usually sooner. If it&apos;s urgent, ping{" "}
          <a
            href="mailto:contact@infrasingularity.com"
            className="text-[var(--color-text-primary)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
          >
            contact@infrasingularity.com
          </a>{" "}
          directly and we&apos;ll bump it up.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60 p-6 backdrop-blur-sm md:p-8"
      noValidate
    >
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
        defaultValue=""
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className={inputCls}
          />
        </Field>
        <Field label="Work email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputCls}
          />
        </Field>
        <Field label="Company" htmlFor="company">
          <input
            id="company"
            name="company"
            autoComplete="organization"
            className={inputCls}
          />
        </Field>
        <Field label="Role" htmlFor="role">
          <input
            id="role"
            name="role"
            autoComplete="organization-title"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="mt-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          Interested in
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((opt) => {
            const active = interest === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setInterest(opt)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-[var(--color-accent)]/50 bg-[var(--color-accent)]/10 text-[var(--color-text-primary)]"
                    : "border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="interest" value={interest} />
      </div>

      <div className="mt-5">
        <Field label="What are you working on?" htmlFor="message">
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="A sentence or two is plenty. We'll ask the right follow-ups."
            className={`${inputCls} resize-y`}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--color-text-muted)]">
          No spam, no drip campaigns. Just a reply from a human.
        </p>
        <Button type="submit" variant="primary" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Send it →"}
        </Button>
      </div>

      {status === "error" && (
        <p className="mt-4 text-xs text-[var(--color-signal-alert)]">
          Something went wrong. Check your email and try again.
        </p>
      )}
    </form>
  );
}

const inputCls =
  "mt-2 block w-full rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/60 px-3 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:border-[var(--color-accent)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        {label}
      </span>
      {children}
    </label>
  );
}
