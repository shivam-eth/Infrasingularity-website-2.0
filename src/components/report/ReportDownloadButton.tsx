"use client";

import { Download } from "lucide-react";

export function ReportDownloadButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 text-[12px] font-medium tracking-tight text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-soft)]"
    >
      <Download className="h-3.5 w-3.5" />
      Save as PDF
    </button>
  );
}
