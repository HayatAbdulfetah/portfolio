import React from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface AvailabilityBadgeProps {
  className?: string;
}

export function AvailabilityBadge({ className }: AvailabilityBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs",
        className
      )}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
      </span>
      <span>{profile.availabilityLabel}</span>
    </div>
  );
}
