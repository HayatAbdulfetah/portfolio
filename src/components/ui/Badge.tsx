import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "coral" | "amber" | "outline";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const styles = {
    default: "border-line bg-surface-muted/85 text-ink",
    accent: "border-accent/30 bg-accent/12 text-accent",
    coral: "border-coral/30 bg-coral/12 text-coral",
    amber: "border-amber/35 bg-amber/12 text-ink",
    outline: "border-line bg-transparent text-muted",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium leading-none tracking-tight",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
