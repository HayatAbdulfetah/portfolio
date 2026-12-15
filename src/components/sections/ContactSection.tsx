"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please write a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: "error",
        text: "Please check the highlighted fields before opening your email client.",
      });
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply-To: ${senderEmail.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatusMessage({
      type: "success",
      text: "Your email client should open with this message pre-filled. You can also reach me directly at hayatabdulfetah7@gmail.com.",
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-multi-glow opacity-80"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Contact"
            title="Let's connect on engineering roles and collaborations."
            description="Open to software engineering internships, junior full-stack opportunities, and collaborative technical projects."
          />
          <AvailabilityBadge className="self-start sm:self-auto" />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The fastest way to reach me is by email or LinkedIn. You can also explore my repositories on GitHub or view my resume.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-bg/70 p-3.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="truncate">{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-line bg-bg/70 p-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>GitHub — HayatAbdulfetah</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-line bg-bg/70 p-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>LinkedIn — Hayat Abdulfetah</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <Link
                  href="/resume"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-bg px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download / Print Resume</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-xl font-bold text-ink">
                  Compose an Email
                </h3>
                <p className="text-sm text-muted">
                  Fill out the fields below to validate your draft and open it directly in your email app.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Abebe Bikila"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about an internship, engineering role, or project collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>
                ) : null}
              </div>

              {statusMessage ? (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
                    statusMessage.type === "error"
                      ? "border-red-400/40 bg-red-500/10 text-red-500"
                      : "border-accent/30 bg-accent/10 text-ink"
                  }`}
                >
                  {statusMessage.text}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted">
                  Opens your default email client to send to {profile.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
