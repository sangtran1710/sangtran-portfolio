"use client";

import { useRef, useState } from "react";
import ProjectThumbnail from "./ProjectThumbnail";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { getProjectByline, type Project } from "@/data/portfolio";
import { useCanHover } from "@/lib/use-media";
import { mediaUrl, prefersSaveData } from "@/lib/media";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  featured?: boolean;
  supporting?: boolean;
  indexLabel?: string;
  className?: string;
}

export default function ProjectCard({
  project,
  priority = false,
  featured = false,
  indexLabel,
  className,
}: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const canHover = useCanHover();

  const credit = getProjectByline(project);
  const hasPreviewVideo = Boolean(project.previewVideo) && !prefersReducedMotion && canHover && !prefersSaveData();

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (hasPreviewVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <Link
      href={project.link || `/projects/${project.slug}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className={cn("group block h-full", className)}
    >
      <article className="flex h-full flex-col">
        <div
          className={cn(
            "media-frame relative w-full overflow-hidden rounded-2xl transition-all duration-300 group-hover:border-foreground/25 group-hover:shadow-[0_18px_44px_-16px_rgba(31,28,24,0.24)]",
            featured ? "aspect-[16/9]" : "aspect-[16/10]"
          )}
        >
          <ProjectThumbnail
            src={project.thumbnail}
            alt={project.title}
            priority={priority}
            className={cn(
              "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018]",
              isHovering && videoReady && hasPreviewVideo ? "opacity-0" : "opacity-100"
            )}
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 960px"
                : "(max-width: 768px) 100vw, 480px"
            }
          />

          {hasPreviewVideo && (
            <video
              ref={videoRef}
              src={mediaUrl(project.previewVideo ?? "")}
              muted
              loop
              playsInline
              preload="none"
              onCanPlay={() => setVideoReady(true)}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200",
                isHovering && videoReady ? "opacity-100" : "opacity-0"
              )}
            />
          )}
        </div>

        <div className="flex flex-1 flex-col pt-3.5">
          <div className="flex items-baseline justify-between gap-4">
            <h3
              className={cn(
                "font-sans font-medium tracking-[-0.015em] text-foreground decoration-foreground/35 underline-offset-4 group-hover:underline",
                featured ? "text-[16.5px]" : "text-[15.5px]"
              )}
            >
              {project.title}
            </h3>
            <span className="shrink-0 font-sans text-[13px] tabular-nums text-quiet">
              {project.year}
            </span>
          </div>

          <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground [text-wrap:pretty]">
            {credit}
          </p>
        </div>
      </article>
    </Link>
  );
}
