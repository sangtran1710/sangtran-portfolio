import type { Metadata } from "next";
import { RND_PROJECTS } from "@/data/portfolio";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "HLSL Material R&D: Unreal Engine",
  description:
    "R&D on HLSL custom materials in Unreal Engine: noise, flowing textures, and procedural patterns for real-time VFX.",
  alternates: {
    canonical: "/rnd/hlsl-material",
  },
  openGraph: {
    title: "HLSL Material R&D: Unreal Engine | Henry Tran",
    description:
      "R&D on HLSL custom materials in Unreal Engine: noise, flowing textures, and procedural patterns for real-time VFX.",
    url: "/rnd/hlsl-material",
    images: ["/images/optimized/new-world-aeternum.jpg"],
  },
};

const VIDEOS = [
  { id: "VTB2IAmcQO8", label: "HLSL Material 1" },
  { id: "go2mcMHq0EQ", label: "HLSL Material 2" },
  { id: "Tuv-oRMs4-E", label: "HLSL Material 3" },
  { id: "DZeDBRn_pJs", label: "HLSL Material 4" },
];

export default function HlslMaterialPage() {
  const project = RND_PROJECTS.find((p) => p.slug === "hlsl-material");

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <div className="relative mx-auto max-w-[960px] px-6 py-24 sm:px-8 sm:py-32">
        <Link
          href="/portfolio#rnd"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Experiments
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {project.category}
            </span>
          </div>
          <h1 className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px] mb-4">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="text-xs font-medium text-muted-foreground border border-border rounded-md px-2.5 py-1 bg-card"
              >
                {tool}
              </span>
            ))}
          </div>
        </header>

        {/* Video grid */}
        <section className="mb-16 space-y-10">
          <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground">Videos</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {VIDEOS.map(({ id, label }) => (
              <div
                key={id}
                className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-[#161514]"
              >
                <iframe
                  src={`https://www.youtube.com/embed/${id}?rel=0`}
                  title={label}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
                <p className="absolute bottom-2 left-2 text-xs font-medium text-white bg-black/70 px-2 py-1 rounded">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Detail: HLSL noise, flowing texture */}
        <div className="prose prose-stone max-w-none pt-8 border-t border-border">
          <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-5">
            HLSL noise &amp; flowing texture
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            This R&D focuses on custom HLSL in Unreal Engine to drive material effects: procedural noise and flowing
            textures that would be expensive or inflexible with node-based materials alone. Writing shader code
            directly gives control over UV animation, noise octaves, and blending so that surfaces can scroll, distort,
            or reveal patterns in real time, useful for energy shields, holograms, damage decals, and environmental VFX.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The clips above show different passes: noise-based distortion, flowing tex coordinates with time and
            parameters, and combinations with Unreal’s material system (e.g. masking, emissive, opacity). All are
            implemented in HLSL inside Unreal’s material editor (Custom Expression / Material Function) for iteration
            speed while keeping the heavy logic in code for performance and reuse across projects.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Techniques used include: animated UVs (pan, scroll), simple and fractal noise (value, simplex-style),
            flow maps for directional distortion, and parameter-driven blend between multiple noise layers. The goal
            is to have reusable, artist-tweakable building blocks (noise scale, speed, intensity) that plug into
            existing materials without rewriting entire graphs.
          </p>

          <div className="grid sm:grid-cols-2 gap-8 mt-12 bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Role</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Technical R&D</li>
                <li>HLSL / Material authoring</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Tech</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Unreal Engine:</strong> Material Editor, Custom Expression</li>
                <li><strong className="text-foreground">HLSL:</strong> Noise, UV flow, procedural texture</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
