import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start justify-center px-4 py-24 sm:px-6">
      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
        404 — Page Not Found
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        This page could not be found.
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        The link you followed may have moved or does not exist. Return to the main portfolio to explore projects and experience.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-95"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>
    </div>
  );
}
