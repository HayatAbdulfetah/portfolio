import React from "react";
import { Award, ExternalLink, FileCheck2, Sparkles, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

const ACHIEVEMENT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "astumsj-second-place": Trophy,
  "digital-bridge-2026": Sparkles,
  "a2sv-internship": Award,
  "bootcamp-certificates": FileCheck2,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="border-b border-line bg-tinted py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Recognition"
          title="Milestones across hackathons, bootcamps, and internships."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => {
            const Icon = ACHIEVEMENT_ICONS[item.id] ?? Award;
            return (
              <Reveal key={item.id} delay={0.05 * index}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-xs transition-colors duration-200 hover:border-coral/50">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-coral/30 bg-coral/12 text-coral">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex items-center gap-2">
                        <Badge variant="amber">{item.category}</Badge>
                        {item.year ? (
                          <span className="font-mono text-xs text-muted">
                            {item.year}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-coral">
                      {item.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>

                  {item.certificateAsset ? (
                    <div className="mt-5 border-t border-line/80 pt-4">
                      <a
                        href={item.certificateAsset}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
