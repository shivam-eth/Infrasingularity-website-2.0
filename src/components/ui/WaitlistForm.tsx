"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setState("error");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: "" }),
      });
      if (!res.ok) throw new Error("submit_failed");
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div
        id="waitlist"
        className="flex items-center gap-3 rounded-full border border-[var(--color-accent-trust)]/30 bg-[var(--color-accent-trust)]/5 px-5 py-3 text-sm"
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-accent-trust)]/20 text-[var(--color-accent-trust)]">
          <Check className="h-3.5 w-3.5" />
        </div>
        <span className="text-[var(--color-text-primary)]">
          You're on the list — we'll be in touch.
        </span>
      </div>
    );
  }

  return (
    <form
      id="waitlist"
      onSubmit={submit}
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
    >
      <div className="relative flex-1">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="your@work.email"
          className={`h-11 w-full rounded-full border bg-[var(--color-card)] px-5 text-sm text-[var(--color-text-primary)] outline-none transition-colors placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/50 ${
            state === "error"
              ? "border-red-500/60"
              : "border-[var(--color-border-strong)]"
          }`}
        />
      </div>
      <button
        type="submit"
        disabled={state === "loading"}
        className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-5 text-sm font-medium tracking-tight text-[#0B1114] transition-colors hover:bg-[var(--color-accent-soft)] disabled:opacity-60"
      >
        {state === "loading" ? "Adding…" : "Join waitlist"}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
