"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Github } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { cn } from "@/lib/utils";

interface FeaturedProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function FeaturedProjectCard({
  project,
  index,
  onSelect,
}: FeaturedProjectCardProps) {
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-soft transition-colors duration-200 hover:border-amber/70 sm:p-8"
    >
      <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
        <div
          className={cn(
            "flex flex-col justify-between lg:col-span-6",
            isReversed && "lg:order-2"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-coral">
                0{index + 1}
              </span>
              <span className="text-muted" aria-hidden="true">
                /
              </span>
              <Badge variant="coral">{project.category}</Badge>
              <Badge variant="outline">{project.status}</Badge>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-coral">
              {project.context}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {project.shortDescription}
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm text-ink sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="truncate">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="amber">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Case Study</span>
            </button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-bg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-bg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Code</span>
              </a>
            ) : null}

            <Link
              href={`/projects/${project.slug}`}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-accent"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={cn("lg:col-span-6", isReversed && "lg:order-1")}>
          <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
            <ProjectPreview type={project.previewType} title={project.title} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
