"use client";

import React, { useState } from "react";
import { ArrowUpRight, Eye, Github } from "lucide-react";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="border-b border-line bg-tinted py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected software engineering work."
            description="Internship contributions, collaborative products, and full-stack builds across health, personal finance, e-commerce, and accessible platforms."
          />

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:self-auto"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 space-y-7">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {/* Secondary Projects */}
        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  Additional Projects
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Bootcamp team projects, backend API exercises, and systems explorations.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={0.04 * idx}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs transition-colors duration-200 hover:border-amber/70">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <ProjectPreview
                          type={project.previewType}
                          title={project.title}
                          compact
                        />
                        <div>
                          <h4 className="font-display text-base font-bold text-ink">
                            {project.title}
                          </h4>
                          <p className="text-xs font-medium text-coral">
                            {project.context}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">{project.status}</Badge>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-muted">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Project</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
