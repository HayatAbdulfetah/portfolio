"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Github } from "lucide-react";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectCategoryFilter, ProjectItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS: ProjectCategoryFilter[] = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "Backend & APIs",
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategoryFilter>("All");

  const filteredFeatured = useMemo(
    () =>
      activeFilter === "All"
        ? featuredProjects
        : featuredProjects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const filteredSecondary = useMemo(
    () =>
      activeFilter === "All"
        ? secondaryProjects
        : secondaryProjects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  return (
    <section
      id="projects"
      className="border-b border-line bg-tinted py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected software engineering work."
            description="Internship contributions, multi-role platforms, full-stack applications, and accessible user interfaces."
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

        {/* Project Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-1.5 shadow-xs"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  isActive ? "text-accent-fg" : "text-muted hover:text-ink"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-accent"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Projects List */}
        {filteredFeatured.length > 0 ? (
          <motion.div layout className="mt-8 space-y-7">
            <AnimatePresence mode="popLayout">
              {filteredFeatured.map((project, index) => (
                <FeaturedProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : null}

        {/* Additional Engineering Projects */}
        {filteredSecondary.length > 0 ? (
          <div
            className={cn(
              filteredFeatured.length > 0
                ? "mt-16 border-t border-line pt-12"
                : "mt-8"
            )}
          >
            <div>
              <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                Additional Engineering Projects
              </h3>
              <p className="mt-1 text-sm text-muted">
                Bootcamp builds, containerized collaborations, bilingual UI engineering, and REST APIs.
              </p>
            </div>

            <motion.div layout className="mt-7 grid gap-5 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredSecondary.map((project) => (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28 }}
                    className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs transition-colors duration-200 hover:border-amber/70"
                  >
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
                        <Badge variant="outline">{project.category}</Badge>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-muted">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="amber">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Details</span>
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        ) : null}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
