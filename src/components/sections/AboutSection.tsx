import React from "react";
import Image from "next/image";
import { Code2, GraduationCap, MapPin, Users } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-line bg-tinted py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building thoughtful software from fundamentals to shipped UI."
        />

        {/* Bento-Style Editorial Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Portrait Card */}
          <Reveal className="h-full min-w-0 lg:col-span-5 lg:row-span-2">
            <div className="flex h-full min-w-0 flex-col gap-4 rounded-3xl border border-line bg-surface p-3.5 shadow-soft">
              <div className="relative flex-1 min-h-[300px] w-full overflow-hidden rounded-xl bg-surface-muted">
                <Image
                  src={profile.portraitPath}
                  alt="Portrait of Hayat Abdulfetah"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="h-full w-full object-cover object-top"
                  priority
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-line bg-bg/85 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-accent">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>University</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-snug text-ink">
                    ASTU · 4th-Year Software Engineering
                  </p>
                </div>
                <div className="min-w-0 rounded-xl border border-line bg-bg/85 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-coral">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Location</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-snug text-ink">
                    Addis Ababa, ET
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio Narrative Card */}
          <Reveal delay={0.05} className="min-w-0 lg:col-span-7">
            <div className="min-w-0 rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-muted">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {profile.interests.map((interest) => (
                  <Badge key={interest} variant="amber">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Compact Bento Highlights: Education, Full-Stack Focus, Team Collaboration */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-xs transition-colors hover:border-accent/50">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-accent/12 text-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-sm font-bold text-ink">
                  Education
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Adama Science and Technology University (ASTU), School of Electrical Engineering and Computing.
                </p>
              </div>

              <div className="min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-xs transition-colors hover:border-amber/70">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber/35 bg-amber/12 text-amber">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-sm font-bold text-ink">
                  Full-Stack Focus
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Building Next.js &amp; React frontends paired with Node.js, Express, and MongoDB Atlas APIs.
                </p>
              </div>

              <div className="min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-xs transition-colors hover:border-coral/50">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-coral/30 bg-coral/12 text-coral">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-sm font-bold text-ink">
                  Team Collaboration
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Shipping software in agile teams through code reviews, shared Git workflows, and UI polish.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
