"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedFeaturedProjects } from "@/lib/portfolio-content";
import ProjectCard from "@/components/projects/ProjectCard";

export default function FeaturedProjects() {
  const { locale } = useLanguage();
  const projects = getLocalizedFeaturedProjects(locale);
  const isVi = locale === "vi";

  return (
    <section
      id="work"
      className="scroll-mt-20 bg-background py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[960px] px-6 sm:px-8">
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground sm:text-[22px]">
            {isVi ? "Dự án nổi bật" : "Selected work"}
          </h2>
          <Link
            href="/portfolio"
            className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {isVi ? "Tất cả dự án →" : "All work →"}
          </Link>
        </div>

        <div className="space-y-8">
          {projects[0] && (
            <ProjectCard
              project={{
                ...projects[0],
                thumbnail: "/images/projects/wolverine/wolverine-artblast-explosion.webp",
              }}
              priority
              featured
              className="w-full"
            />
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects[1] && (
              <ProjectCard
                project={{
                  ...projects[1],
                  thumbnail: "/images/projects/spider-man-2/story-fire.webp",
                }}
                priority
                supporting
                className="w-full"
              />
            )}
            {projects[2] && (
              <ProjectCard
                project={projects[2]}
                supporting
                className="w-full"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
