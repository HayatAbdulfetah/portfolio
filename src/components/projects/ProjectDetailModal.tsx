"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { ProjectPreview } from "@/components/projects/ProjectPreview";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-line bg-surface p-6 shadow-card sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="coral">{project.category}</Badge>
                  <Badge variant="outline">{project.status}</Badge>
                </div>
                <h3
                  id="case-study-drawer-title"
                  className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-coral">
                  {project.context} · {project.subtitle}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.featured ? (
              <div className="mt-6">
                <ProjectPreview type={project.previewType} title={project.title} />
              </div>
            ) : null}

            <div className="mt-6 flex-1 space-y-6">
              {/* 1. Project Overview & Problem Solved */}
              <section>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  1. Overview &amp; Problem Solved
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {project.problemAndOverview}
                </p>
              </section>

              {/* 2. Specific Role & Contributions */}
              <section>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  2. My Role &amp; Contributions
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.roleAndContributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 3. Technical Architecture & Stack */}
              <section className="rounded-2xl border border-line bg-bg/70 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <h4>3. Technical Architecture &amp; Stack</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.architectureSummary}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="amber">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </section>

              {/* 4. Key Features Implemented */}
              <section>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-coral">
                  4. Key Features Implemented
                </h4>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {project.keyFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 rounded-xl border border-line bg-bg/60 px-3 py-2 text-xs font-medium text-ink"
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

            {/* 5. Available Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90"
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
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-bg px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : null}
                {!project.liveUrl && !project.githubUrl ? (
                  <span className="text-xs text-muted">
                    Repository &amp; deployment links available upon request.
                  </span>
                ) : null}
              </div>

              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                <span>Full Case Study Page</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
