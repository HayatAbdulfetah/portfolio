import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { experiences } from "@/data/experience";
import { featuredProjects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { PrintResumeButton } from "@/components/resume/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Curriculum Vitae for ${profile.name} — ${profile.headline}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#home"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <PrintResumeButton />
      </div>

      <article className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-10 print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-line pb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            {profile.name}
          </h1>
          <p className="mt-1 text-base font-semibold text-accent">
            {profile.headline} · {profile.academicStatus}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              {profile.email}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              github.com/HayatAbdulfetah
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Education
          </h2>
          <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <p className="font-display text-base font-bold text-ink">
              {profile.university}
            </p>
            <span className="text-sm text-muted">
              {profile.school} · B.Sc. Software Engineering (4th Year)
            </span>
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Experience & Activities
          </h2>
          <div className="mt-3 space-y-5">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-base font-bold text-ink">
                    {exp.role} — {exp.organization}
                  </h3>
                  <span className="text-xs font-medium text-muted">
                    {exp.timeframe}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-muted">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4">
            {featuredProjects.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-ink">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {project.technologies.join(" · ")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {project.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Technical Skills
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="text-sm">
                <span className="font-semibold text-ink">{group.title}: </span>
                <span className="text-muted">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Achievements & Recognition
          </h2>
          <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-muted">
            {achievements.map((ach) => (
              <li key={ach.id}>
                <span className="font-semibold text-ink">{ach.title}</span> —{" "}
                {ach.issuer}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
