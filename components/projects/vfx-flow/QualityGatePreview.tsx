"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertOctagon, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";

export default function QualityGatePreview() {
  const [mode, setMode] = useState<"blocked" | "ready">("blocked");

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Tab Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-section/60 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          {mode === "blocked" ? (
            <ShieldAlert className="h-5 w-5 text-rose-700" />
          ) : (
            <ShieldCheck className="h-5 w-5 text-emerald-700" />
          )}
          <span className="font-sans text-lg font-medium text-foreground">
            Interactive Asset QC Check
          </span>
        </div>

        <div className="inline-flex rounded-lg border border-border bg-background p-1">
          <button
            type="button"
            onClick={() => setMode("blocked")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold tracking-normal transition-all ${
              mode === "blocked"
                ? "bg-rose-100 text-rose-900 border border-rose-300 shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <AlertOctagon className="h-3.5 w-3.5 text-rose-700" />
            Errors Found (Blocked)
          </button>
          <button
            type="button"
            onClick={() => setMode("ready")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold tracking-normal transition-all ${
              mode === "ready"
                ? "bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
            All Passed (Ready)
          </button>
        </div>
      </div>

      {/* Screen Preview */}
      <div className="relative aspect-[16/9] w-full bg-[#161514]">
        <Image
          src={
            mode === "blocked"
              ? "/projects/vfx-flow/showcase_asset_qc_blocked.png"
              : "/projects/vfx-flow/showcase_asset_qc_ready.png"
          }
          alt={
            mode === "blocked"
              ? "VFX Flow Asset QC Gate Blocked state showing naming violations"
              : "VFX Flow Asset QC Gate Ready state showing all rules verified"
          }
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
      </div>

      {/* Explanation Banner */}
      <div className="border-t border-border bg-card p-5 sm:p-6">
        {mode === "blocked" ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-rose-700 text-xs font-semibold tracking-normal">
              <span className="h-2 w-2 rounded-full bg-rose-600 animate-pulse" />
              Status: 1 Error, 1 Warning | Submission Locked
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The automated scan flagged a disallowed <code className="text-rose-800 bg-rose-100 border border-rose-200 px-1.5 py-0.5 rounded">_vfx</code> substring 
              in <code className="text-foreground font-medium">fire_pillar_vfx</code>, and marked particle capacity at <code className="text-amber-900 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded">RISK (&gt;30k budget)</code>.
              The tool locks the changelist creation button until naming errors are resolved, preventing bad commits from reaching the Perforce mainline.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold tracking-normal">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Status: Ready | All Checks Passed
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              All 8 naming conventions, required <code className="text-emerald-900 bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 rounded">.thumbnail</code> presence, 
              parent <code className="text-emerald-900 bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 rounded">.assetkit</code> hierarchy, and particle count budgets 
              are verified. The changelist staging action unlocks and pre-formats the dual-format commit description automatically.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
