import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Celestial Legion: Xianxia Combat VFX",
  description:
    "A real-time combat VFX study and technical art test built in Unreal Engine Niagara for an unannounced Chinese fantasy project, featuring talisman rune seals, golden radiance, and mass celestial legion summoning.",
  alternates: {
    canonical: "/rnd/celestial-legion-vfx",
  },
  openGraph: {
    title: "Celestial Legion: Xianxia Combat VFX | Henry Tran",
    description:
      "Breakdown of Eastern fantasy combat VFX, talisman seal shaders, sequencer choreography, and Niagara legion summoning in Unreal Engine.",
    url: "/rnd/celestial-legion-vfx",
    images: ["/projects/celestial-legion-vfx/poster.jpg"],
  },
};

const facts = [
  { label: "Role", value: "VFX Artist" },
  { label: "Origin / Scope", value: "Outsource Production Test (Mid 2024)" },
  { label: "Built with", value: "Unreal Engine 5, Niagara, Sequencer" },
];

const systems = [
  {
    title: "Taoist Rune Seal & Qi Channeling",
    body: "A cylindrical rotating talisman rune seal orbiting the Taoist sage, constructed with scrolling emissive UVs and dynamic radial glow to signal skill initialization.",
  },
  {
    title: "Ascension & Radiant Energy Burst",
    body: "The elder ascends skyward as a blinding burst of golden qi erupts, combining directional light streaks, ascending gold embers, and dramatic camera framing.",
  },
  {
    title: "Celestial Legion Summoning",
    body: "A massive formation of glowing golden armored phantom warriors spawned across the platform grid, simultaneously kneeling and rising in battle-ready stance.",
  },
];

const processShots = [
  {
    src: "/projects/celestial-legion-vfx/golden-warrior-lookdev.webp",
    alt: "Golden warrior effect look development in an Unreal preview",
    caption: "Testing how the gold reads across the armor and silhouette.",
  },
  {
    src: "/projects/celestial-legion-vfx/dissolve-material.webp",
    alt: "Unreal material graph and glowing sphere preview",
    caption: "Material work in progress: the glow and dissolve controls beside the preview.",
  },
  {
    src: "/projects/celestial-legion-vfx/warrior-viewport.webp",
    alt: "Armored warrior model in a 3D viewport with colored setup markers",
    caption: "A viewport check of the warrior asset before the glowing treatment.",
  },
  {
    src: "/projects/celestial-legion-vfx/effect-placement-test.webp",
    alt: "In-level effect placement test with guide lines around a ground circle",
    caption: "An early placement test in the level. The yellow lines and red circle are guides, not final VFX.",
  },
];

export default function CelestialLegionVfxPage() {
  return (
    <article className="bg-background text-foreground">
      <header className="mx-auto max-w-[960px] px-6 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        <Link
          href="/portfolio#rnd"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to experiments
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div>
            <p className="text-sm font-medium text-primary">Outsource Production Test, Mid 2024</p>
            <h1 className="mt-3 max-w-4xl font-sans text-[30px] font-medium leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[42px]">
              Celestial Legion VFX
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A stylized Eastern fantasy combat VFX study exploring talisman seal mechanics,
            radiant golden qi, and large-scale phantom army summoning in Unreal Engine.
          </p>
        </div>

        <dl className="mt-12 grid border-y border-border sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="py-5 sm:border-r sm:border-border sm:px-6 sm:first:pl-0 sm:last:border-r-0"
            >
              <dt className="text-xs text-quiet">{fact.label}</dt>
              <dd className="mt-1 text-sm text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Video Showcase */}
      <section aria-label="Celestial Legion VFX showcase" className="mx-auto max-w-[960px] px-6 pb-20 sm:px-8">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-[#161514] shadow-lg">
          <video
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster="/projects/celestial-legion-vfx/poster.jpg"
          >
            <source src="/projects/celestial-legion-vfx/showcase.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>
      </section>

      {/* Systems Breakdown */}
      <section className="border-y border-border bg-section text-foreground">
        <div className="mx-auto max-w-[960px] px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <h2 className="font-sans text-[22px] font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-[26px]">What I built</h2>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Commissioned as a technical art test for an unannounced action RPG, the sequence combines character animation, emissive materials, Niagara mesh particles, and Sequencer timing into a single combat ultimate.
            </p>
          </div>

          <div className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-3">
            {systems.map((system) => (
              <div key={system.title}>
                <h3 className="font-sans text-[18px] font-medium tracking-[-0.015em] text-foreground">{system.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{system.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <figure>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-[#161514]">
                <Image
                  src="/projects/celestial-legion-vfx/celestial-soldiers.jpg"
                  alt="Summoned golden celestial warrior legion in battle formation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <figcaption className="mt-3 text-sm text-quiet">
                Low-angle view of the golden celestial army emerging simultaneously across the field.
              </figcaption>
            </figure>

            <figure>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-[#161514]">
                <Image
                  src="/projects/celestial-legion-vfx/poster.jpg"
                  alt="Taoist sage raising hand with radiant golden rays and rotating talisman ring"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <figcaption className="mt-3 text-sm text-quiet">
                Taoist elder channeling radiant golden qi with rotating rune seal ring.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Technical Decisions */}
      <section className="mx-auto max-w-[960px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="font-sans text-[22px] font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-[26px]">
              Technical decisions
            </h2>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="text-lg font-medium text-foreground">Large-scale particle instancing & draw calls</h3>
              <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                Spawning a dense legion of phantom warriors requires careful budget control. Niagara mesh particles with baked animation poses and shared material instances were used instead of full skeletal characters to keep the large formation cheap to render and minimize CPU draw calls.
              </p>
            </div>
            <div className="border-t border-border pt-10">
              <h3 className="text-lg font-medium text-foreground">Sequencer choreography & animation timing</h3>
              <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                The entire sequence is driven through Unreal Sequencer to tightly align camera cuts, particle burst cues,
                and character animation. The rune circle winds up first, followed by the ascension leap, climaxing with the
                ground-level reveal of the summoned army.
              </p>
            </div>
            <div className="border-t border-border pt-10">
              <h3 className="text-lg font-medium text-foreground">Emissive balance & overdraw management</h3>
              <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                Golden effects in night/dark settings easily lead to excessive post-process bloom blowout and overdraw.
                Intensity curves were calibrated so the rune scripts maintain sharp readability without blinding the camera,
                and particle boundaries were trimmed to reduce wasteful translucent blending.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-[#161514]">
              <Image
                src="/projects/celestial-legion-vfx/rune-circle.jpg"
                alt="Rotating talisman rune seal around character"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <figcaption className="mt-3 text-sm text-quiet">
              Cylindrical talisman rune ring with custom scrolling UV and emissive pulse.
            </figcaption>
          </figure>

          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-[#161514]">
              <Image
                src="/projects/celestial-legion-vfx/army-array.jpg"
                alt="Bird-eye view of celestial army formation on platform"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <figcaption className="mt-3 text-sm text-quiet">
              High-angle view demonstrating the multi-row grid alignment of the summoned legion.
            </figcaption>
          </figure>
        </div>

        <div className="mt-20 border-t border-border pt-12">
          <h2 className="font-sans text-[22px] font-medium tracking-[-0.02em] text-foreground sm:text-[26px]">From the workbench</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            A few snapshots from the material, character, and level tests behind the sequence.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {processShots.map((shot) => (
              <figure key={shot.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-[#161514]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Next Pass */}
      <section className="border-t border-border bg-section">
        <div className="mx-auto grid max-w-[960px] gap-8 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="font-sans text-[22px] font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-[26px]">Future Polish</h2>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            For full gameplay integration, the next pass would incorporate custom cracked-earth ground decals under
            each summoned soldier and dynamic disintegration dissolve shaders when the army executes its coordinated strike.
          </p>
        </div>
      </section>
    </article>
  );
}
