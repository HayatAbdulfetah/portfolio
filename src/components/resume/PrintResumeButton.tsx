"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-95"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
