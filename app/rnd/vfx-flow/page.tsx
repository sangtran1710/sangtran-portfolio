import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck, Terminal, Wrench, Lock, Layers, Zap } from "lucide-react";
import QualityGatePreview from "@/components/projects/vfx-flow/QualityGatePreview";

export const metadata: Metadata = {
  title: "VFX Flow: Production Asset Validator & Perforce Submission Tool",
  description:
    "A lightweight, non-intrusive pipeline companion tool built for a confidential AAA production (PROJECT-TITAN) to automate asset QC, protect shared repositories, and streamline Perforce submissions.",
  alternates: {
    canonical: "/rnd/vfx-flow",
  },
  openGraph: {
    title: "VFX Flow | Henry Tran",
    description:
      "Technical breakdown of the automated QC validator, work log rollover engine, and Perforce staging toolkit built for AAA game production.",
    url: "/rnd/vfx-flow",
    images: ["/projects/vfx-flow/showcase_asset_qc_ready.png"],
  },
};

const facts = [
  { label: "Role", value: "VFX Technical Artist / Pipeline Tool Developer" },
  { label: "Production Target", value: "Confidential AAA Action Title (PROJECT-TITAN)" },
  { label: "Built with", value: "PowerShell 5.1, WPF (XAML), Python, Perforce CLI, Task Scheduler" },
];

const metrics = [
  {
    number: "< 2 min",
    label: "Submission Prep",
    subtext: "Reduced from ~15 min manual verification",
  },
  {
    number: "Write-Lock",
    label: "Shared Library Protection",
    subtext: "Guards core /fx_library/ from rogue check-ins",
  },
  {
    number: "Nightly",
    label: "Automated Shelves",
    subtext: "Scheduled Perforce backup of active changelists",
  },
  {
    number: "8 Checks",
    label: "Pre-Flight Validation",
    subtext: "Naming, paths, texture formats & asset limits",
  },
];

export default function VfxFlowPage() {
  return (
    <article className="bg-background text-foreground">
      {/* Header */}
      <header className="mx-auto max-w-[960px] px-6 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        <Link
          href="/portfolio#rnd"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Experiments
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary border border-primary/25">
                <Wrench className="h-3.5 w-3.5" />
                Pipeline Tooling & Quality Gate
              </span>
              <span className="text-xs text-quiet font-mono">PROJECT-TITAN</span>
            </div>
            <h1 className="max-w-4xl font-sans text-[30px] font-medium leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[42px]">
              VFX Flow
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A production pipeline toolkit and automated quality gatekeeper engineered to prevent
            asset submission errors, protect shared game repositories, and accelerate daily artist workflows.
          </p>
        </div>

        {/* Fact metadata bar */}
        <dl className="mt-12 grid border-y border-border sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="py-5 sm:border-r sm:border-border sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              <dt className="text-xs text-quiet">{fact.label}</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {/* Key Metrics Banner */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="font-sans text-[24px] font-semibold tracking-tight text-primary sm:text-[28px]">
                {m.number}
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                {m.label}
              </div>
              <p className="mt-1 text-xs text-quiet">{m.subtext}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Hero Video Section */}
      <section aria-label="VFX Flow live screencast" className="mx-auto max-w-[960px] px-6 pb-20 sm:px-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-[#161514] shadow-lg">
          <video
            className="aspect-video w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster="/projects/vfx-flow/showcase_asset_qc_ready.png"
          >
            <source src="/projects/vfx-flow/showcase.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-quiet">
          <span>Live screencast: Work Log, Asset QC Gate, and Perforce Submission Staging</span>
          <span className="font-mono">WPF / XAML GUI · Multi-Threaded Runspaces</span>
        </div>
      </section>

      {/* The Core Problem */}
      <section className="bg-section py-20 text-foreground border-y border-border">
        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                Production Context
              </p>
              <h2 className="font-sans text-[22px] font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-[26px]">
                Why 6 PM submissions break AAA builds
              </h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-muted-foreground sm:text-lg">
              <p>
                In high-velocity AAA development, artists work up to the deadline before committing
                large changelists to Perforce. With dozens of interrelated files (.visualeffect, .material, .texture, .model),
                manual checks fail under pressure.
              </p>
              <div className="grid gap-6 sm:grid-cols-3 pt-4">
                <div className="rounded-xl border border-rose-300/80 bg-rose-50/90 p-5">
                  <h3 className="font-semibold text-rose-800 text-sm mb-1">Naming & Syntax Errors</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Forbidden substrings like &apos;_vfx&apos; or incorrect texture suffixes break automated build packaging.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-300/80 bg-amber-50/90 p-5">
                  <h3 className="font-semibold text-amber-900 text-sm mb-1">Shared Library Regressions</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Accidental check-ins to common /fx_library/ files silently break assets across the entire studio.
                  </p>
                </div>
                <div className="rounded-xl border border-sky-300/80 bg-sky-50/90 p-5">
                  <h3 className="font-semibold text-sky-900 text-sm mb-1">Uncommitted WIP Loss</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Unshelved local experiments risk corruption or accidental overwrites during daily mainline syncs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 1: Automated Asset QC & Submission Gate */}
      <section className="mx-auto max-w-[960px] px-6 py-24 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Pillar 01
          </span>
          <h2 className="mt-2 font-sans text-[22px] font-medium tracking-[-0.02em] text-foreground sm:text-[26px]">
            Automated Asset QC & Readiness Gate
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            A static analysis engine scans authored files before any changelist can be created.
            Try toggling the interactive gate below to inspect how violations are caught and resolved.
          </p>
        </div>

        <QualityGatePreview />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <ShieldCheck className="h-5 w-5 text-primary mb-3" />
            <h3 className="text-base font-medium text-foreground">8-Rule Validation Engine</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Enforces strict lowercase tokens, forbidden substring filters (_vfx, _fx, _gp),
              map suffixes (_c, _n, _g, _m), and VFX descriptor hierarchies.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <Zap className="h-5 w-5 text-primary mb-3" />
            <h3 className="text-base font-medium text-foreground">Particle Budget Heuristics</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Parses particle system capacities and flags configurations exceeding 30,000 particles
              before runtime profiling to prevent catastrophic overdraw spikes.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <Layers className="h-5 w-5 text-primary mb-3" />
            <h3 className="text-base font-medium text-foreground">Integrity & AssetKit Audits</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Verifies mandatory .thumbnail presence for all materials and effects, ensuring
              assets never ship with missing editor icons or broken AssetKit links.
            </p>
          </div>
        </div>
      </section>

      {/* Pillar 2: Production Work Log */}
      <section className="bg-background py-24 border-t border-border">
        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Pillar 02
              </span>
              <h2 className="mt-2 font-sans text-[22px] font-medium tracking-[-0.02em] text-foreground sm:text-[26px]">
                Command-Driven Work Log & Rollover Engine
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Context-switching between Jira, Perforce, and DCC viewports slows artists down.
                VFX Flow provides an ultra-fast inline terminal interface for tracking daily production beats.
              </p>

              <ul className="mt-8 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                  <span>
                    <strong className="text-foreground">Inline Shorthand:</strong> Fast input supporting tags like{" "}
                    <code className="text-xs bg-section border border-border px-1.5 py-0.5 rounded text-foreground">!high</code>,{" "}
                    <code className="text-xs bg-section border border-border px-1.5 py-0.5 rounded text-foreground">@today</code>, and{" "}
                    <code className="text-xs bg-section border border-border px-1.5 py-0.5 rounded text-foreground">cl:10523140</code>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                  <span>
                    <strong className="text-foreground">Task Rollover:</strong> Incomplete tasks automatically move to the next day with a slip-day counter (<code className="text-xs font-semibold text-rose-700">+9d</code>).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                  <span>
                    <strong className="text-foreground">Brief PDF Parser:</strong> Uses PyMuPDF to extract task names, due dates, and review notes directly from review briefs.
                  </span>
                </li>
              </ul>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
              <Image
                src="/projects/vfx-flow/showcase_work_log.png"
                alt="VFX Flow Work Log interface with color-coded status rows and rollover banner"
                width={1200}
                height={675}
                className="w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <figcaption className="p-4 text-xs text-muted-foreground border-t border-border bg-card">
                Color-coded task states: Done (Green), Doing (Amber), Waiting (Blue), Blocked (Red with slip counter).
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Pillar 3: Perforce Submission & Library Guard */}
      <section className="mx-auto max-w-[960px] px-6 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <figure className="order-2 lg:order-1 overflow-hidden rounded-2xl border border-border bg-card shadow-md">
            <Image
              src="/projects/vfx-flow/showcase_submission_workflow.png"
              alt="Perforce Submission staging interface with color-coded asset families and dual-format descriptions"
              width={1200}
              height={675}
              className="w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <figcaption className="p-4 text-xs text-muted-foreground border-t border-border bg-card">
              P4 Submission Manager: Smart file visualization, dual description generators, and scheduled 23:00 auto-shelve.
            </figcaption>
          </figure>

          <div className="order-1 lg:order-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Pillar 03
            </span>
            <h2 className="mt-2 font-sans text-[22px] font-medium tracking-[-0.02em] text-foreground sm:text-[26px]">
              Perforce Automation & Shared Library Guard
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Writing accurate changelist descriptions and sorting asset dependencies by hand is prone to oversight.
              VFX Flow automates the entire Perforce staging pass.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Shared Library Protection Gate</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Intercepts changelists touching common directories like <code className="text-foreground font-medium">/fx_library/</code> or <code className="text-foreground font-medium">/shared/</code>,
                    locking submission until an explicit supervisor override is granted.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Dual-Format Description Generator</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Produces synchronized internal sync check blocks for lead reviews alongside formal
                    bulleted descriptions for formal Perforce P4V changelist commits with one click.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Automated Nightly Shelve at 23:00</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    A background Windows Task Scheduler passes checked-out assets into a pending shelf
                    every night without reverting local changes, providing an automated safety net against lost work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Engineering Decisions */}
      <section className="bg-background py-20 border-t border-border">
        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                Engineering
              </p>
              <h2 className="font-sans text-[22px] font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-[26px]">
                Technical decisions
              </h2>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-foreground">Multi-Threaded Runspaces for Responsive UI</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Perforce CLI queries and regex file scans can block the main application thread on large workspaces.
                  I designed the backend using isolated PowerShell Runspaces, offloading heavy I/O operations asynchronously
                  so the XAML WPF interface remains responsive without UI freezing during large directory queries.
                </p>
              </div>
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-medium text-foreground">Asset-Only Sandboxing Boundary</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The tool operates strictly in user-space without requiring administrative privileges or intrusive daemons.
                  It interacts purely through standard Perforce CLI wrappers, ensuring safe, frictionless deployment on production workstations.
                </p>
              </div>
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-medium text-foreground">Confidentiality & NDA Sanitization</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Built and verified in real production at Sparx* for a confidential AAA action-adventure project.
                  All depot paths, client identifiers, and project codenames in this showcase have been sanitized to{" "}
                  <code className="text-primary font-medium">PROJECT-TITAN</code> and <code className="text-primary font-medium">[STUDIO-FX]</code> in full accordance with client non-disclosure agreements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <footer className="border-t border-border bg-section py-16">
        <div className="mx-auto flex max-w-[960px] flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-8">
          <div>
            <h3 className="font-sans text-[18px] font-medium tracking-[-0.015em] text-foreground">Looking for hands-on pipeline & VFX support?</h3>
            <p className="mt-1 text-sm text-muted-foreground">Open to senior remote roles, freelance VFX, and studio tool development.</p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/portfolio#rnd"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-background"
            >
              All Experiments
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </footer>
    </article>
  );
}
