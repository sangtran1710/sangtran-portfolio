"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useCanHover } from "@/lib/use-media";
import { mediaUrl, prefersSaveData } from "@/lib/media";

interface SpotlightItem {
  title: string;
  description: string;
  image: string;
  previewVideo: string;
  crop: string;
  link: string;
}

export default function TechnicalSpotlight() {
  const { locale } = useLanguage();
  const isVi = locale === "vi";
  const prefersReducedMotion = Boolean(useReducedMotion());

  const spotlights: SpotlightItem[] = [
    {
      title: "Houdini Destruction",
      description: isVi
        ? "Tối ưu mô phỏng phá hủy Houdini cho real-time."
        : "Houdini destruction sims converted for real-time.",
      image: "/assets/blog/houdini-wolverine-destructibles/poster-prop-destruction.webp",
      previewVideo: "/assets/blog/houdini-wolverine-destructibles/prop-preview.mp4",
      crop: "object-center",
      link: "/blog/houdini-destructibles-and-vfx-pipeline",
    },
    {
      title: "Stormfront",
      description: isVi
        ? "Mây thể tích và tia chớp hai nhịp trong Unreal Engine."
        : "Volumetric storm clouds and dynamic lightning.",
      image: "/assets/blog/stormfront/poster-wide.jpg",
      previewVideo: "/assets/blog/stormfront/storm-preview.mp4",
      crop: "object-center",
      link: "/blog/stormfront-volumetric-cloud-lightning",
    },
    {
      title: "VFX Flow",
      description: isVi
        ? "Kiểm tra asset và Perforce submission pipeline."
        : "Perforce asset validation and submission tool.",
      image: "/projects/vfx-flow/showcase_asset_qc_ready.png",
      previewVideo: "/projects/vfx-flow/showcase.mp4",
      crop: "object-center",
      link: "/rnd/vfx-flow",
    },
  ];

  return (
    <section id="technical-spotlight" className="scroll-mt-20 bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-[960px] px-6 sm:px-8">
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground sm:text-[22px]">
            {isVi ? "Nghiên cứu & Công cụ VFX" : "VFX studies & tools"}
          </h2>
          <Link
            href="/articles"
            className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {isVi ? "Tất cả nghiên cứu →" : "All studies →"}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {spotlights.map((item) => (
            <SpotlightCard key={item.title} item={item} prefersReducedMotion={prefersReducedMotion} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpotlightCard({
  item,
  prefersReducedMotion,
}: {
  item: SpotlightItem;
  prefersReducedMotion: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovering, setHovering] = useState(false);
  const [ready, setReady] = useState(false);
  const canHover = useCanHover();
  const allowVideo = !prefersReducedMotion && canHover && !prefersSaveData();

  const enter = () => {
    setHovering(true);
    if (allowVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
  };
  const leave = () => {
    setHovering(false);
    videoRef.current?.pause();
  };

  const showVideo = hovering && ready && allowVideo;

  return (
    <Link
      href={item.link}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      className="group block h-full"
    >
      <article className="flex h-full flex-col">
        <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl transition-colors duration-200 group-hover:border-foreground/25">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className={`object-cover transition-opacity duration-300 ${item.crop} ${showVideo ? "opacity-0" : "opacity-100"}`}
            sizes="(max-width: 768px) 100vw, 320px"
          />
          {allowVideo && (
            <video
              ref={videoRef}
              src={mediaUrl(item.previewVideo)}
              muted
              loop
              playsInline
              preload="none"
              onCanPlay={() => setReady(true)}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                showVideo ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </div>
        <div className="pt-3.5">
          <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground decoration-foreground/35 underline-offset-4 group-hover:underline">
            {item.title}
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground [text-wrap:pretty]">
            {item.description}
          </p>
        </div>
      </article>
    </Link>
  );
}
