"use client";

import { useState } from "react";
import { type ProjectCategory } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedProjects } from "@/lib/portfolio-content";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";

export default function ProjectGrid() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");
  const { locale, copy } = useLanguage();
  const allProjects = getLocalizedProjects(locale);
  const projects = allProjects.filter((p) => p.projectType !== "film");
  const filters: { value: "all" | ProjectCategory; label: string }[] = [
    { value: "all", label: copy.categories.all },
    { value: "aaa", label: copy.categories.aaa },
    { value: "realtime", label: copy.categories.realtime },
    { value: "cinematic", label: copy.categories.cinematic },
  ];

  const filtered =
    active === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
        {filters.map(({ value, label }) => {
          const isSelected = active === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(value)}
              className={cn(
                "min-h-9 rounded-lg px-3.5 py-1.5 text-[13px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isSelected
                  ? "bg-foreground font-medium text-background"
                  : "bg-foreground/[0.05] text-muted-foreground hover:bg-foreground/[0.09] hover:text-foreground"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <div key={project.slug} className={index === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={project} featured={index === 0} priority={index < 3} />
            </div>
          ))}
        </div>
      ) : (
        <div className="surface-card flex w-full flex-col items-center justify-center rounded-xl py-16">
          <p className="text-[13px] text-muted-foreground">{copy.common.noProjects}</p>
        </div>
      )}
    </div>
  );
}
