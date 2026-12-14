import React from "react";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <div className="mb-3 inline-flex items-center gap-2.5">
        <span
          className="h-px w-7 bg-accent"
          aria-hidden="true"
        />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
