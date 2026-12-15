"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { cn } from "@/lib/utils";

const FOCUS_LAYERS = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Layers,
    summary:
      "Responsive interfaces, Next.js App Router architecture, state management, and accessible UI.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Redux Toolkit",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Code2,
    summary:
      "Structured REST APIs, JWT authentication, role-based access, and MongoDB Atlas persistence.",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "JWT Auth",
      "REST APIs",
    ],
  },
  {
    id: "core",
    label: "Foundations",
    icon: Cpu,
    summary:
      "Multi-language foundations, containerized local tooling, and collaborative workflows.",
    stack: ["Python", "Java", "C++", "Docker", "Git & GitHub", "Postman"],
  },
] as const;

export function HeroSection() {
  const [activeLayer, setActiveLayer] =
    useState<(typeof FOCUS_LAYERS)[number]["id"]>("frontend");
  const currentLayer =
    FOCUS_LAYERS.find((layer) => layer.id === activeLayer) ?? FOCUS_LAYERS[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line bg-bg pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle architectural grid and multi-tone Teal + Coral radial accents */}
      <div
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-multi-glow"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <AvailabilityBadge />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/90 px-3 py-1.5 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <p className="mt-7 font-mono text-sm font-medium tracking-wide text-accent">
              Hello, I&apos;m
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {profile.name}
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-muted sm:text-xl">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg shadow-soft transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-amber hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download My Resume</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line/80 pt-6">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span
                className="hidden h-4 w-px bg-line sm:inline-block"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-muted">
                ASTU · {profile.school}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Developer System Composition on Tinted Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-line bg-tinted p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                    Engineering Stack
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-ink">
                    Full-Stack Architecture
                  </p>
                </div>
                <span className="rounded-full border border-coral/35 bg-coral/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-coral">
                  Interactive
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Engineering focus areas"
                className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-line bg-surface p-1"
              >
                {FOCUS_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  const isActive = layer.id === activeLayer;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLayer(layer.id)}
                      className={cn(
                        "inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
                        isActive
                          ? "bg-tinted text-accent shadow-xs"
                          : "text-muted hover:text-ink"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{layer.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="mt-4 rounded-2xl border border-line bg-surface p-4"
              >
                <p className="text-sm leading-relaxed text-ink">
                  {currentLayer.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {currentLayer.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-amber/35 bg-amber/12 px-2.5 py-1 font-mono text-xs font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-surface p-3.5 transition-colors hover:border-accent/50">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Internship
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    A2SV Frontend
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Afya Healthcare Platform
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-3.5 transition-colors hover:border-coral/50">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-coral">
                    Recognition
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    ASTU MSJ Bootcamp
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    2nd Place Team Award
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
