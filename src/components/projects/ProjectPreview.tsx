"use client";

import React from "react";
import {
  Activity,
  Blocks,
  Camera,
  CheckSquare,
  Container,
  HeartHandshake,
  Languages,
  Layers,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  Wallet,
  WifiOff,
} from "lucide-react";
import { ProjectPreviewType } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  type: ProjectPreviewType;
  title: string;
  compact?: boolean;
}

export function ProjectPreview({
  type,
  title,
  compact = false,
}: ProjectPreviewProps) {
  if (compact) {
    const iconMap: Record<ProjectPreviewType, React.ReactNode> = {
      afya: <Activity className="h-5 w-5" aria-hidden="true" />,
      rbac: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
      flora: <ShoppingBag className="h-5 w-5" aria-hidden="true" />,
      gasha: <HeartHandshake className="h-5 w-5" aria-hidden="true" />,
      pennywise: <Wallet className="h-5 w-5" aria-hidden="true" />,
      bootcamp: <Layers className="h-5 w-5" aria-hidden="true" />,
      openpath: <Container className="h-5 w-5" aria-hidden="true" />,
      aisyncso: <Languages className="h-5 w-5" aria-hidden="true" />,
      "rest-apis": <Terminal className="h-5 w-5" aria-hidden="true" />,
      voting: <Blocks className="h-5 w-5" aria-hidden="true" />,
      kawaii: <CheckSquare className="h-5 w-5" aria-hidden="true" />,
    };

    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber/35 bg-amber/12 text-amber">
        {iconMap[type]}
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} interface architecture preview`}
      className="relative overflow-hidden rounded-2xl border border-line bg-tinted/80 p-4 sm:p-5"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-60"
        aria-hidden="true"
      />
      <div className="relative z-10">
        {type === "afya" && <AfyaSchematic />}
        {type === "rbac" && <RbacSchematic />}
        {type === "flora" && <FloraSchematic />}
        {type === "gasha" && <GashaSchematic />}
        {type === "pennywise" && <PennywiseSchematic />}
      </div>
    </div>
  );
}

function SchematicHeader({ label, tag }: { label: string; tag: string }) {
  return (
    <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
          {label}
        </span>
      </div>
      <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-coral">
        {tag}
      </span>
    </div>
  );
}

function AfyaSchematic() {
  return (
    <div>
      <SchematicHeader label="Afya · Clinical UI" tag="Offline-First" />
      <div className="grid gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-line bg-surface p-3 sm:col-span-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Activity className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Patient Record View
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-medium text-accent">
              <WifiOff className="h-2.5 w-2.5" aria-hidden="true" />
              Offline Sync
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-4/5 rounded-full bg-surface-muted" />
            <div className="h-2.5 w-3/5 rounded-full bg-surface-muted/80" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {["Vitals", "Encounters", "Records"].map((tab, idx) => (
              <div
                key={tab}
                className={cn(
                  "rounded-lg border px-2 py-1.5 text-center text-[11px] font-medium",
                  idx === 0
                    ? "border-accent/40 bg-accent/12 text-accent"
                    : "border-line bg-bg/60 text-muted"
                )}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-line bg-surface p-3 sm:col-span-2">
          <span className="text-xs font-semibold text-ink">Next.js Modules</span>
          <div className="space-y-2">
            {["Landing Flow", "Patient Ownership", "Vitals Tracking"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-lg border border-line/80 bg-bg/70 px-2.5 py-1.5 text-[11px] text-muted"
                >
                  <span>{item}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RbacSchematic() {
  return (
    <div>
      <SchematicHeader label="RBAC · Multi-Role System" tag="JWT + Atlas" />
      <div className="grid gap-2.5 sm:grid-cols-3">
        {[
          {
            role: "Admin",
            desc: "System & member control",
            tone: "text-accent border-accent/35 bg-accent/10",
          },
          {
            role: "Supervisor",
            desc: "Attendance oversight",
            tone: "text-coral border-coral/35 bg-coral/10",
          },
          {
            role: "User",
            desc: "Self check-in & profile",
            tone: "text-amber border-amber/35 bg-amber/10",
          },
        ].map((panel) => (
          <div
            key={panel.role}
            className="rounded-xl border border-line bg-surface p-3"
          >
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold",
                panel.tone
              )}
            >
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              {panel.role}
            </span>
            <p className="mt-2.5 text-xs font-semibold text-ink">Dashboard</p>
            <p className="mt-1 text-[11px] text-muted">{panel.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FloraSchematic() {
  return (
    <div>
      <SchematicHeader label="Flora&Co. · Commerce" tag="Delivery Portal" />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <ShoppingBag className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Storefront
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="h-8 rounded-md bg-surface-muted" />
            <div className="h-8 rounded-md bg-surface-muted/80" />
          </div>
          <p className="mt-2 text-[11px] text-muted">Cart &amp; AI assist</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <Lock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
            Admin Panel
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-3 w-full rounded bg-surface-muted" />
            <div className="h-3 w-3/4 rounded bg-amber/35" />
          </div>
          <p className="mt-2 text-[11px] text-muted">Auth &amp; orders</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <Camera className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            Delivery Portal
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-3 w-4/5 rounded bg-surface-muted" />
            <div className="h-3 w-full rounded bg-accent/25" />
          </div>
          <p className="mt-2 text-[11px] text-muted">Proof of Delivery</p>
        </div>
      </div>
    </div>
  );
}

function GashaSchematic() {
  return (
    <div>
      <SchematicHeader label="Gasha Safe Space · UX" tag="Accessible UI" />
      <div className="rounded-xl border border-line bg-surface p-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-coral/12 text-coral">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">
                Supportive Navigation Flow
              </p>
              <p className="text-[11px] text-muted">
                Calm, accessible, user-centered design
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-bg px-2.5 py-0.5 text-[10px] font-medium text-muted">
            <Sparkles className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
            A11y Focus
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Clear Hierarchy", "Safe Guidance", "Accessible Forms"].map(
            (pill) => (
              <div
                key={pill}
                className="rounded-lg border border-line/80 bg-bg/70 px-2 py-2 text-center text-[11px] font-medium text-ink"
              >
                {pill}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function PennywiseSchematic() {
  return (
    <div>
      <SchematicHeader label="Pennywise · Finance" tag="In Development" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#D6CFC2] bg-[#FAF7F0] p-3 text-[#162427]">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
              Budget Workspace
            </span>
            <span className="font-mono text-[10px] text-[#C84B2B]">Light</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg bg-[#F3EFE6] px-2.5 py-1.5 text-[11px]">
              <span>Transactions</span>
              <span className="h-1.5 w-8 rounded-full bg-[#0F766E]/60" />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#F3EFE6] px-2.5 py-1.5 text-[11px]">
              <span>Savings Goals</span>
              <span className="h-1.5 w-10 rounded-full bg-[#D98A2B]" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#263D42] bg-[#152428] p-3 text-[#F4F1EA]">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>Theme Parity</span>
            <span className="font-mono text-[10px] text-[#FF785A]">Dark</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg bg-[#0D171A] px-2.5 py-1.5 text-[11px] text-[#9FB3B8]">
              <span>Category Limits</span>
              <span className="h-1.5 w-9 rounded-full bg-[#2DD4BF]" />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#0D171A] px-2.5 py-1.5 text-[11px] text-[#9FB3B8]">
              <span>Overview Panel</span>
              <span className="h-1.5 w-7 rounded-full bg-[#FBBF24]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
