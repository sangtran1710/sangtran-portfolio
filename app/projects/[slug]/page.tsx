import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Play } from "lucide-react";
import ProjectVideo from "@/components/projects/ProjectVideo";
import BreakdownMedia from "@/components/projects/BreakdownMedia";
import { PROJECTS, getProjectByline } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/seo";

interface Props {
  params: { slug: string };
}

/** Shared external action buttons (MobyGames verification + ArtStation breakdown) in project headers. */
function ProjectExternalLinks({
  mobyGamesUrl,
  artstationUrl,
}: {
  mobyGamesUrl?: string;
  artstationUrl?: string;
}) {
  if (!mobyGamesUrl && !artstationUrl) return null;
  const btnCls =
    "inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-section px-4 py-2 font-sans text-[13px] font-medium text-foreground transition-colors hover:border-border-hover hover:text-foreground";
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      {mobyGamesUrl && (
        <a href={mobyGamesUrl} target="_blank" rel="noopener noreferrer" className={btnCls}>
          <span>Verified Game Credit on MobyGames</span>
        </a>
      )}
      {artstationUrl && (
        <a href={artstationUrl} target="_blank" rel="noopener noreferrer" className={btnCls}>
          <span>View on ArtStation ↗</span>
        </a>
      )}
    </div>
  );
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  const image = project.thumbnail || "/images/og-main.jpg";
  return {
    title: `${project.title} - VFX Project`,
    description: project.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${project.title} - Henry Tran`,
      description: project.description,
      url,
      type: "article",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${project.title} VFX project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} - Henry Tran`,
      description: project.description,
      images: [absoluteUrl(image)],
    },
  };
}

const CATEGORY_LABELS: Record<string, string> = {
  aaa: "AAA",
  realtime: "Real-time",
  cinematic: "Cinematic",
  igaming: "iGaming",
};

function getYoutubeEmbedUrl(url: string): string {
  if (url.startsWith("/")) return url;
  if (url.includes("/embed/")) return url;
  const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return `https://www.youtube.com/embed/${url}`;
  return url;
}

function getYoutubeVideoId(url: string): string | null {
  const match = url.match(/(?:v=|youtu\.be\/|\/embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function getYoutubeWatchUrl(url: string): string {
  const id = getYoutubeVideoId(url);
  if (!id) return url;
  const timeMatch = url.match(/[?&](?:t|start)=(\d+)/);
  const timeParam = timeMatch ? `&t=${timeMatch[1]}s` : "";
  return `https://www.youtube.com/watch?v=${id}${timeParam}`;
}

export default function ProjectDetailPage({ params }: Props) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const embedUrl = project.videoUrl ? getYoutubeEmbedUrl(project.videoUrl) : null;
  const technicalNotes =
    project.technicalNotes && project.technicalNotes.length > 0
      ? project.technicalNotes
      : [...(project.constraints || []), ...(project.technicalHighlights || [])].slice(0, 3);

  const isWolverineBehance = project.slug === "wolverine" && !!project.evidenceBreakdown;

  const wolverineItems = project.evidenceBreakdown || [];
  const heroLoopItem = wolverineItems.find((i) => i.title.includes("Helix Engine")) || wolverineItems[0];
  const pyroLoopItem = wolverineItems.find((i) => i.title.includes("Warehouse")) || wolverineItems[1];
  const creditsItem = wolverineItems.find((i) => i.title.includes("Credits"));
  const referenceFootageItems = wolverineItems.filter((i) =>
    ["Official gameplay", "Behind-the-Scenes", "Aggressive & Stealth", "Cinematic Cutscenes"].some((k) =>
      i.title.toLowerCase().includes(k.toLowerCase())
    )
  );
  const combatLoopItems = wolverineItems.filter(
    (i) => i !== heroLoopItem && i !== pyroLoopItem && i !== creditsItem && !referenceFootageItems.includes(i)
  );

  if (isWolverineBehance) {
    return (
      <article className="w-full bg-background pt-28 pb-20 text-foreground">
        <header className="mx-auto max-w-[960px] px-6 pb-12 sm:px-8 sm:pb-14">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/portfolio"
              className="group inline-flex min-h-11 items-center gap-2 font-sans text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              All Work
            </Link>
          </div>

          <h1 className="mb-2 font-sans text-[26px] font-medium tracking-[-0.02em] text-foreground sm:text-[34px]">
            {project.title}
          </h1>

          <p className="text-[14px] text-muted-foreground">
            {getProjectByline(project)} · {project.duration ?? project.year}
          </p>

          <p className="mt-1.5 font-sans text-[13px] text-muted-foreground/80">
            {[
              ...project.categories.map((cat) => CATEGORY_LABELS[cat] ?? cat),
              project.engine,
              project.platform,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-foreground/85">
            My work on Marvel&apos;s Wolverine spans gameplay and cinematics, from fire and destruction to rain, water, and atmosphere.
            Alongside creating the effects, I worked through the technical challenges of bringing them into the game.
            This selection offers a glimpse of that broader contribution.
          </p>

          <ProjectExternalLinks
            mobyGamesUrl={project.mobyGamesUrl}
            artstationUrl={project.artstationUrl}
          />
        </header>

        {heroLoopItem && (
          <section aria-label="Helix Engine VFX" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
            <div className="overflow-hidden rounded-lg border border-border bg-black">
              <BreakdownMedia
                image={heroLoopItem.image}
                loopVideo={heroLoopItem.loopVideo}
                video={heroLoopItem.video}
                title={heroLoopItem.title}
                link={heroLoopItem.link}
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-b border-border/70 pb-3">
              <h3 className="text-[14.5px] font-medium text-foreground">
                {heroLoopItem.title}
              </h3>
            </div>
          </section>
        )}

        {pyroLoopItem && (
          <section aria-label="Warehouse Simulation VFX" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
            <div className="overflow-hidden rounded-lg border border-border bg-black">
              <BreakdownMedia
                image={pyroLoopItem.image}
                loopVideo={pyroLoopItem.loopVideo}
                video={pyroLoopItem.video}
                title={pyroLoopItem.title}
                link={pyroLoopItem.link}
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-b border-border/70 pb-3">
              <h3 className="text-[14.5px] font-medium text-foreground">
                {pyroLoopItem.title}
              </h3>
            </div>
          </section>
        )}

        <section aria-label="Cinematic & Combat VFX Breakdown" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-7">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              Cinematic &amp; Gameplay VFX
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              Looping in-engine cinematic, simulation, and proprietary viewport captures.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {combatLoopItems.map((item, i) => (
              <div
                key={i}
                className={`flex flex-col justify-between ${
                  i === combatLoopItems.length - 1 && combatLoopItems.length % 2 === 1 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="overflow-hidden rounded-lg border border-border bg-black">
                  <BreakdownMedia
                    image={item.image}
                    loopVideo={item.loopVideo}
                    video={item.video}
                    title={item.title}
                    link={item.link}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between border-b border-border/70 pb-2.5">
                  <h3 className="text-[14px] font-medium text-foreground">
                    {item.title}
                  </h3>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-sans text-[12px] text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/70"
                    >
                      {item.link.includes("youtube.com") || item.link.includes("youtu.be") ? "YouTube" : "Footage"}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Production Stills & Visual Development" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-7">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              Production Stills &amp; Environment Volumetrics
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              High-resolution in-engine frames, dynamic lighting &amp; architectural destruction.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                src: "/images/projects/wolverine/wolverine-artblast-hangar.webp",
                title: "Trask Research Facility & Volumetric Hangar",
                dim: "2560 × 1440",
              },
              {
                src: "/images/projects/wolverine/wolverine-artblast-explosion.webp",
                title: "High-Density Industrial Blast Compound",
                dim: "2560 × 1440",
              },
              {
                src: "/images/projects/wolverine/wolverine-madripoor.webp",
                title: "Madripoor Underworld Environment & Night Lighting",
                dim: "1600 × 900",
              },
              {
                src: "/images/projects/wolverine/wolverine-action.webp",
                title: "Visceral Combat Stance & Silhouette Lighting",
                dim: "1600 × 900",
              },
            ].map((still, idx) => (
              <figure key={idx} className="flex flex-col justify-between">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
                  <Image
                    src={still.src}
                    alt={still.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between border-b border-border/70 pb-2.5">
                  <h3 className="text-[14px] font-medium text-foreground">
                    {still.title}
                  </h3>
                  <span className="font-sans text-[12px] tabular-nums text-muted-foreground">
                    {still.dim}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {embedUrl && (
          <section aria-label="Master VFX Showreel" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
            <div className="mb-6">
              <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
                Project showreel (55s)
              </h2>
              <p className="text-[13.5px] text-muted-foreground">
                Compiled gameplay and cinematic VFX sequences on PlayStation 5.
              </p>
            </div>
            <ProjectVideo
              embedUrl={embedUrl}
              watchUrl={project.watchUrl || getYoutubeWatchUrl(project.videoUrl!)}
              poster={project.videoPoster || project.thumbnail || "/images/NWA.jpg"}
              title={project.title}
              videoTitle={project.videoTitle}
            />
          </section>
        )}

        <section aria-label="In-Game Proof & References" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-6">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              In-Game End Credits &amp; Reference Footage
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              Official production verification and reference combat development archives.
            </p>
          </div>

          {creditsItem && (
            <div className="mb-8">
              <div className="overflow-hidden rounded-lg border border-border bg-black">
                <BreakdownMedia
                  image={creditsItem.image}
                  loopVideo={creditsItem.loopVideo}
                  video={creditsItem.video}
                  title={creditsItem.title}
                  link={creditsItem.link}
                />
              </div>
              <div className="mt-3 flex flex-col justify-between gap-3 border-b border-border/70 pb-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-[14.5px] font-medium text-foreground">
                    {creditsItem.title}
                  </h3>
                  {creditsItem.tag && (
                    <span className="font-sans text-[12px] text-muted-foreground">
                      · {creditsItem.tag}
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-4">
                  {creditsItem.link && (
                    <a
                      href={creditsItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      Verify on YouTube
                    </a>
                  )}
                  {project.mobyGamesUrl && (
                    <a
                      href={project.mobyGamesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      MobyGames Credit
                    </a>
                  )}
                  {project.artstationUrl && (
                    <a
                      href={project.artstationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      ArtStation
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {referenceFootageItems.map((refItem, idx) => (
              <a
                key={idx}
                href={refItem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-lg border border-border bg-section p-3 transition-colors hover:border-border-hover"
              >
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md border border-border bg-black">
                  <Image
                    src={refItem.image}
                    alt={refItem.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="h-3.5 w-3.5 fill-white text-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="line-clamp-1 text-[13.5px] font-medium text-foreground group-hover:underline underline-offset-4">
                    {refItem.title}
                  </h4>
                  <p className="mt-0.5 font-sans text-[12px] text-muted-foreground">
                    Public Footage
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <footer className="mx-auto mt-16 max-w-[960px] border-t border-border px-6 pt-10 sm:px-8">
          <div className="grid grid-cols-2 gap-6 border-b border-border/70 pb-6 sm:grid-cols-4">
            <div>
              <p className="font-sans text-[12px] text-muted-foreground">Role</p>
              <p className="mt-1 text-[14px] font-medium text-foreground">{project.role}</p>
            </div>
            <div>
              <p className="font-sans text-[12px] text-muted-foreground">Engine</p>
              <p className="mt-1 text-[14px] font-medium text-foreground">{project.engine || "Proprietary Engine"}</p>
            </div>
            <div>
              <p className="font-sans text-[12px] text-muted-foreground">Platform</p>
              <p className="mt-1 text-[14px] font-medium text-foreground">{project.platform || "PlayStation 5"}</p>
            </div>
            <div>
              <p className="font-sans text-[12px] text-muted-foreground">Studio / Client</p>
              <p className="mt-1 text-[14px] font-medium text-foreground">
                {project.studio ? `${project.studio} / ${project.client}` : project.client}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
            <p className="font-sans text-[12.5px] text-muted-foreground">
              <span className="mr-1.5 text-muted-foreground/70">Tools:</span>
              {project.techStack.join(" · ")}
            </p>

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-[12.5px] text-muted-foreground">
                Production Credit:{" "}
                <span className="font-medium text-foreground">
                  {project.productionCredit ?? "Sparx* (Virtuos) for Insomniac Games"}
                </span>
              </p>
              {project.mobyGamesUrl && (
                <a
                  href={project.mobyGamesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-[12.5px] text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  Verified on MobyGames
                </a>
              )}
              {project.artstationUrl && (
                <a
                  href={project.artstationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-[12.5px] text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  ArtStation
                </a>
              )}
            </div>
          </div>
        </footer>
      </article>
    );
  }

  return (
    <article className="w-full bg-background pt-28 pb-20 text-foreground">
      <div className="mx-auto mb-6 flex max-w-[960px] items-center justify-between px-6 sm:px-8">
        <Link
          href="/portfolio"
          className="group inline-flex min-h-11 items-center gap-2 font-sans text-[13px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          All Work
        </Link>
        {project.steamUrl && (
          <div className="flex items-center gap-4">
            <a
              href={project.steamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-sans text-[13px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Official Store
            </a>
          </div>
        )}
      </div>

      <header className="mx-auto max-w-[960px] px-6 pb-12 sm:px-8 sm:pb-14">
        <h1 className="mb-2 font-sans text-[26px] font-medium tracking-[-0.02em] text-foreground sm:text-[34px]">
          {project.title}
        </h1>

        <p className="text-[14px] text-muted-foreground">
          {getProjectByline(project)} · {project.duration ?? project.year}
        </p>

        <p className="mt-1.5 font-sans text-[13px] text-muted-foreground/80">
          {[
            ...project.categories.map((cat) => CATEGORY_LABELS[cat] ?? cat),
            project.engine,
            project.platform,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>

        {(project.description || project.workSummary) && (
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-foreground/85">
            {project.description || project.workSummary}
          </p>
        )}

        <ProjectExternalLinks
          mobyGamesUrl={project.mobyGamesUrl}
          artstationUrl={project.artstationUrl}
        />
      </header>

      {project.evidenceBreakdown && project.evidenceBreakdown.length > 0 && (
        <section aria-label="Production Breakdown" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-7">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              {project.slug === "spider-man-2"
                ? "Cinematic VFX, Project Context & Credits"
                : "Production Breakdown"}
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              {project.slug === "spider-man-2"
                ? "Real-time gameplay captures, environmental destruction & in-game credits."
                : "In-engine captures, fluid simulations & real-time visual assets."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {project.evidenceBreakdown.map((item, i) => (
              <figure
                key={i}
                className={`flex flex-col justify-between ${
                  project.evidenceBreakdown!.length % 2 !== 0 && i === project.evidenceBreakdown!.length - 1
                    ? "sm:col-span-2"
                    : ""
                }`}
              >
                <div className="overflow-hidden rounded-lg border border-border bg-black">
                  <BreakdownMedia
                    image={item.image}
                    loopVideo={item.loopVideo}
                    video={item.video}
                    title={item.title}
                    link={item.link}
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-3 border-b border-border/70 pb-2.5">
                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-[14px] font-medium text-foreground">
                      {item.title}
                    </h3>
                    {item.tag && (
                      <span className="whitespace-nowrap font-sans text-[12px] text-muted-foreground">
                        · {item.tag}
                      </span>
                    )}
                  </div>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex shrink-0 items-center gap-1 font-sans text-[12px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      {item.link.includes("mobygames") ? "MobyGames Credit" : "Footage"}
                    </a>
                  ) : item.timestamps && item.timestamps.length > 0 ? (
                    <div className="flex items-center gap-2">
                      {item.timestamps.map((ts, idx) => (
                        <a
                          key={idx}
                          href={ts.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-0.5 font-sans text-[12px] text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground"
                        >
                          {ts.time}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </figcaption>
                {item.caption && (
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                    {item.caption}
                  </p>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {project.breakdownClips && project.breakdownClips.length > 0 && (
        <section aria-label="Selected Breakdown Clips" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-7">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              Selected Breakdown Clips
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              High-tempo live gameplay captures, animated pop-up graphics &amp; stylized Niagara effects.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.breakdownClips.slice(0, 6).map((clip) => {
              const id = getYoutubeVideoId(clip.url);
              const watchUrl = getYoutubeWatchUrl(clip.url);
              if (!id) return null;
              return (
                <a
                  key={id}
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between"
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-black transition-colors group-hover:border-border-hover">
                    <Image
                      src={`https://img.youtube.com/vi/${id}/sddefault.jpg`}
                      alt={clip.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
                      <div className="rounded-full border border-white/20 bg-black/70 p-2.5 text-white shadow-sm">
                        <Play className="ml-0.5 h-4 w-4 fill-white" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-b border-border/70 pb-2.5">
                    <h3 className="text-[14px] font-medium text-foreground group-hover:underline underline-offset-4">
                      {clip.title}
                    </h3>
                    <span className="font-sans text-[12px] text-muted-foreground transition-colors group-hover:text-foreground">
                      Watch
                    </span>
                  </div>
                  {clip.caption && (
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                      {clip.caption}
                    </p>
                  )}
                </a>
              );
            })}
          </div>
        </section>
      )}

      {embedUrl ? (
        <section aria-label="Project showreel" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-6">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              Project showreel
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              High-definition in-engine sequences and gameplay montage.
            </p>
          </div>
          <ProjectVideo
            embedUrl={embedUrl}
            watchUrl={project.watchUrl || (project.videoUrl ? getYoutubeWatchUrl(project.videoUrl) : "")}
            poster={project.videoPoster || project.thumbnail || "/images/NWA.jpg"}
            title={project.title}
            videoTitle={project.videoTitle}
          />
        </section>
      ) : !project.evidenceBreakdown || project.evidenceBreakdown.length === 0 ? (
        project.thumbnail ? (
          <section aria-label="Hero Showcase" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </div>
          </section>
        ) : null
      ) : null}

      {project.images && project.images.length > 0 && (!project.evidenceBreakdown || project.evidenceBreakdown.length === 0) && (
        <section aria-label="Production Gallery" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
          <div className="mb-7">
            <h2 className="mb-1 font-sans text-[16px] font-medium tracking-[-0.01em] text-foreground">
              Production Gallery
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              High-resolution in-engine captures, material passes &amp; visual development frames.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.images.map((img, i) => (
              <figure key={i} className="flex flex-col justify-between">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
                  <Image
                    src={img}
                    alt={`${project.title} Capture ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between border-b border-border/70 pb-2.5">
                  <h3 className="text-[14px] font-medium text-foreground">
                    {project.title} Frame
                  </h3>
                  <span className="font-sans text-[12px] tabular-nums text-muted-foreground">
                    Shot {String(i + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section aria-label="My part in the production" className="mx-auto mb-16 max-w-[960px] px-6 sm:mb-20 sm:px-8">
        <div className="border-t border-border pt-10">
          <h2 className="mb-4 font-sans text-[15px] font-medium tracking-[-0.01em] text-foreground">
            My part in the production
          </h2>
          <div className="space-y-4">
            {project.contributions.map((item, i) => (
              <p key={i} className="max-w-2xl text-[15px] leading-relaxed text-foreground/85">
                {item}
              </p>
            ))}
          </div>

          {technicalNotes.length > 0 && (
            <div className="mt-8 border-t border-border/70 pt-8">
              <h3 className="mb-3 font-sans text-[14px] font-medium text-foreground">
                Technical Notes
              </h3>
              <div className="space-y-2">
                {technicalNotes.slice(0, 3).map((note, i) => (
                  <p key={i} className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
                    {note}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="mx-auto mt-16 max-w-[960px] border-t border-border px-6 pt-10 sm:px-8">
        <div className="mb-6 grid grid-cols-2 gap-6 text-xs sm:grid-cols-4">
          <div>
            <span className="mb-1 block font-sans text-[12px] text-muted-foreground">
              Role
            </span>
            <span className="text-[14px] font-medium text-foreground">{project.role}</span>
          </div>
          <div>
            <span className="mb-1 block font-sans text-[12px] text-muted-foreground">
              Engine
            </span>
            <span className="text-[14px] font-medium text-foreground">
              {project.engine || "Proprietary"}
            </span>
          </div>
          <div>
            <span className="mb-1 block font-sans text-[12px] text-muted-foreground">
              Platform
            </span>
            <span className="text-[14px] font-medium text-foreground">
              {project.platform || "Console / PC"}
            </span>
          </div>
          <div>
            <span className="mb-1 block font-sans text-[12px] text-muted-foreground">
              {project.studio
                ? project.projectType === "film"
                  ? "Studio / Release"
                  : "Studio / Client"
                : "Client"}
            </span>
            <span className="text-[14px] font-medium text-foreground">
              {project.studio ? `${project.studio} / ${project.client}` : project.client}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center">
          <p className="font-sans text-[12.5px] text-muted-foreground">
            <span className="mr-1.5 text-muted-foreground/70">Tech:</span>
            {project.techStack.join(" · ")}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-[12.5px] text-muted-foreground">
              Production Credit:{" "}
              <span className="font-medium text-foreground">
                {project.productionCredit ??
                  (project.role.toLowerCase().includes("freelance")
                    ? `Freelance / ${project.client}`
                    : project.client
                    ? `Credited under Sparx* / ${project.client}`
                    : "Sparx* - A Virtuos Studio")}
              </span>
            </p>
            {project.mobyGamesUrl && (
              <a
                href={project.mobyGamesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-[12.5px] text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                MobyGames Credit
              </a>
            )}
            {project.artstationUrl && (
              <a
                href={project.artstationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-[12.5px] text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                ArtStation
              </a>
            )}
            {project.steamUrl && (
              <a
                href={project.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-[12.5px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Steam
              </a>
            )}
          </div>
        </div>
      </footer>
    </article>
  );
}
