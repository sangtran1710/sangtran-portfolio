import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Youtube } from "lucide-react";

export const metadata: Metadata = {
  title: "Erlangmon VFX",
  description:
    "A stylized character VFX study built in Unreal Engine with Niagara, custom materials, animation timing, and mobile performance in mind.",
  alternates: {
    canonical: "/rnd/erlangmon-vfx",
  },
  openGraph: {
    title: "Erlangmon VFX | Henry Tran",
    description:
      "A breakdown of stylized character effects, custom shading, timing integration, and mobile optimization.",
    url: "/rnd/erlangmon-vfx",
    images: ["/projects/erlangmon-vfx/poster.jpg"],
  },
};

const facts = [
  { label: "Role", value: "VFX and Technical Artist" },
  { label: "Target", value: "Mobile stylized RPG" },
  { label: "Built with", value: "Unreal Engine, Niagara, Blender" },
];

const systems = [
  {
    title: "Buff aura",
    body: "A ground decal, spear-tip beam, and expanding rings give the buff a readable silhouette without hiding the character.",
  },
  {
    title: "Skill slash",
    body: "A straight-UV slash mesh combines a cyan core, eroded gold edge, and a brief wolf-head flash for a clear impact beat.",
  },
  {
    title: "Character shading",
    body: "An unlit master material layers cel shading, Fresnel rim light, and scrolling noise so the character and effects share one visual language.",
  },
];

export default function ErlangmonVfxPage() {
  return (
    <article className="bg-background text-foreground">
      <header className="mx-auto max-w-[960px] px-6 pt-28 pb-10 sm:px-8 sm:pb-12">
        <Link
          href="/portfolio#rnd"
          className="inline-flex min-h-11 items-center gap-2 text-[13px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to experiments
        </Link>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div>
            <h1 className="max-w-4xl font-sans text-[26px] font-medium tracking-[-0.02em] text-foreground sm:text-[34px]">
              Erlangmon VFX
            </h1>
            <p className="mt-2 text-[13px] text-muted-foreground">
              Personal VFX study · 2026 · {facts.map((fact) => fact.value).join(" · ")}
            </p>
          </div>
          <p className="max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
            A compact character-effects package built around clear combat timing,
            reusable materials, and a mobile-friendly render budget.
          </p>
        </div>
      </header>

      <section aria-label="Erlangmon VFX showcase" className="mx-auto max-w-[960px] px-6 pb-16 sm:px-8">
        <video
          className="aspect-video w-full rounded-lg border border-border bg-section object-cover"
          controls
          playsInline
          preload="metadata"
          poster="/projects/erlangmon-vfx/poster.webp"
        >
          <source src="/projects/erlangmon-vfx/showcase.mp4" type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <div className="mt-3 flex justify-end">
          <a
            href="https://www.youtube.com/watch?v=-Fa3KLNeicA&t=17s"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 text-[13px] text-muted-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
            Watch on YouTube
          </a>
        </div>
      </section>

      <section className="border-t border-border bg-section text-foreground">
        <div className="mx-auto max-w-[960px] px-6 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <h2 className="font-sans text-[18px] font-medium tracking-[-0.01em] text-foreground">What I built</h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              I treated the brief as a small production pipeline rather than a single effect.
              The result combines three readable VFX systems with a shared shading setup and
              timing controls that can be tuned without rebuilding each variant.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-border/60 pt-8 md:grid-cols-3">
            {systems.map((system) => (
              <div key={system.title}>
                <h3 className="font-sans text-[15px] font-medium text-foreground">{system.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{system.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
            <figure>
              <div className="relative aspect-[807/659] overflow-hidden rounded-lg border border-border bg-background">
                <Image
                  src="/projects/erlangmon-vfx/cel-shading.webp"
                  alt="Erlangmon character with blue cel shading and Fresnel rim light"
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
              </div>
              <figcaption className="mt-2.5 text-[13px] text-muted-foreground">
                Character look development using the shared unlit material.
              </figcaption>
            </figure>

            <figure>
              <div className="relative aspect-[686/680] overflow-hidden rounded-lg border border-border bg-background">
                <Image
                  src="/projects/erlangmon-vfx/buff-aura.webp"
                  alt="Erlangmon character standing inside cyan buff rings"
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 340px"
                />
              </div>
              <figcaption className="mt-2.5 text-[13px] text-muted-foreground">
                The buff stays low and open around the character silhouette.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-6 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="font-sans text-[18px] font-medium tracking-[-0.01em] text-foreground">
              Technical decisions
            </h2>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-[15px] font-medium text-foreground">One control path for timing and color</h3>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                Slash variants share a global color curve, while gameplay timing offsets the
                attack effects by 1.31 seconds to meet the animation contact point. Buff effects
                remain immediate, so each gameplay event keeps its intended response.
              </p>
            </div>
            <div className="border-t border-border pt-8">
              <h3 className="text-[15px] font-medium text-foreground">Mobile-aware geometry and overdraw</h3>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                Tight slash and ring meshes reduce unused translucent coverage. I checked the
                result with Unreal&apos;s Shader Complexity and Overdraw views, then kept the effect
                layers focused on the silhouette and impact frames that matter most.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure>
            <div className="relative aspect-[1898/1023] overflow-hidden rounded-lg border border-border bg-section">
              <Image
                src="/projects/erlangmon-vfx/material-graph.webp"
                alt="Unreal Engine material graph used for Erlangmon VFX"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-muted-foreground">Shared material controls.</figcaption>
          </figure>

          <figure>
            <div className="relative aspect-[1904/926] overflow-hidden rounded-lg border border-border bg-section">
              <Image
                src="/projects/erlangmon-vfx/niagara-system.webp"
                alt="Unreal Engine Niagara system for the Erlangmon effect"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-muted-foreground">Niagara system assembly.</figcaption>
          </figure>
        </div>
      </section>

      <section className="border-t border-border bg-section">
        <div className="mx-auto grid max-w-[960px] gap-8 px-6 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="font-sans text-[18px] font-medium tracking-[-0.01em] text-foreground">Next pass</h2>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            I would push the electricity around the spear tip, test cheaper blend modes where
            the silhouette allows it, and give the final color and timing curves one more polish
            pass. Those changes would add energy without making the effect busier.
          </p>
        </div>
      </section>
    </article>
  );
}
