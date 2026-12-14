import React from "react";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-line bg-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Activities"
          title="Engineering internships and technical training."
          description="Collaborative product engineering and structured full-stack software development programs."
        />

        <div className="relative mt-12 space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-line sm:before:block">
          {experiences.map((item, index) => (
            <Reveal key={item.id} delay={0.05 * index}>
              <div className="relative sm:pl-14">
                <div
                  className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-bg sm:flex"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </div>

                <article className="rounded-3xl border border-line bg-surface p-6 shadow-xs transition-colors duration-200 hover:border-amber/70 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">{item.type}</Badge>
                        <span className="font-mono text-xs text-muted">
                          {item.timeframe}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-ink">
                        {item.role}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.organization}</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-line/80 pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
