import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Layers } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { ProjectPreview } from "@/components/projects/ProjectPreview";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </Link>

      <div className="mt-6 rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="coral">{project.category}</Badge>
          <Badge variant="outline">{project.status}</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base font-medium text-coral">
          {project.context} · {project.subtitle}
        </p>

        {project.featured ? (
          <div className="mt-7">
            <ProjectPreview type={project.previewType} title={project.title} />
          </div>
        ) : null}

        <div className="mt-8 space-y-7">
          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              1. Overview &amp; Problem Solved
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-muted">
              {project.problemAndOverview}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              2. My Role &amp; Contributions
            </h2>
            <ul className="mt-3 space-y-2.5">
              {project.roleAndContributions.map((contribution) => (
                <li
                  key={contribution}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink sm:text-base"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-bg/70 p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <h2>3. Technical Architecture &amp; Stack</h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {project.architectureSummary}
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="amber">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-coral">
              4. Key Features Implemented
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 rounded-xl border border-line bg-bg/60 px-3.5 py-2.5 text-sm font-medium text-ink"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-95"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Repository</span>
              </a>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
