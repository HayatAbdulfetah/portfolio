import React from "react";
import {
  Code2,
  Compass,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  competencies: Compass,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools and engineering foundations I work with."
          description="Grouped across programming languages, frontend architecture, backend APIs, databases, and developer tooling."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            const spanClass =
              index < 3 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <Reveal key={group.id} delay={0.04 * index} className={spanClass}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-xs transition-colors duration-200 hover:border-amber/70">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber/35 bg-amber/12 text-amber">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line/80 pt-4">
                    {group.items.map((skill) => (
                      <Badge key={skill} variant="amber">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
