"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useCanHover } from "@/lib/use-media";
import { mediaUrl, prefersSaveData } from "@/lib/media";

interface SpotlightItem {
  tag: string;
  title: string;
  description: string;
  image: string;
  previewVideo: string;
  crop: string;
  link: string;
}

interface SketchbookNote {
  src: string;
  alt: string;
  caption: string;
  href: string;
  tilt: string;
}

export default function TechnicalSpotlight() {
  const { locale } = useLanguage();
  const isVi = locale === "vi";
  const prefersReducedMotion = Boolean(useReducedMotion());

  const spotlights: SpotlightItem[] = [
    {
      tag: "Houdini RBD",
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
      tag: "UE5 Shader",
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
      tag: "Perforce Tool",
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

  const sketches: SketchbookNote[] = [
    {
      src: "/images/craft/sketch-houdini-fracture.jpg",
      alt: "Ink and watercolor study of fractured stone slabs",
      caption: isVi ? "Tách lớp mảnh vỡ" : "Staged RBD fracture",
      href: "/blog/houdini-destructibles-and-vfx-pipeline",
      tilt: "-rotate-[1deg]",
    },
    {
      src: "/images/craft/sketch-stormfront-cloud.jpg",
      alt: "Ink and watercolor study of volumetric storm cloud and lightning",
      caption: isVi ? "Sét & mây bão" : "Storm cloud lighting",
      href: "/blog/stormfront-volumetric-cloud-lightning",
      tilt: "rotate-[0.9deg]",
    },
    {
      src: "/images/craft/sketch-waterfall-flow.jpg",
      alt: "Ink and watercolor study of waterfall sheet flow",
      caption: isVi ? "Dải UV thác nước" : "Continuous flow UVs",
      href: "/blog/waterfall-channel-flow",
      tilt: "-rotate-[0.8deg]",
    },
    {
      src: "/images/craft/sketch-vfx-pipeline.jpg",
      alt: "Ink and watercolor study of shader and asset QC pipeline nodes",
      caption: isVi ? "Cổng kiểm tra QC" : "Pre-submit QC gate",
      href: "/rnd/vfx-flow",
      tilt: "rotate-[1.1deg]",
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

        <div className="mt-12">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <span className="font-hand text-[20px] leading-none text-[#B8522A]">
              {isVi ? "Từ cuốn sổ tay" : "From the sketchbook"}
            </span>
            <span className="text-[12.5px] text-quiet">
              {isVi ? "Nhấn vào hình để xem chi tiết" : "Click a sketch to open the breakdown"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            {sketches.map((sketch) => (
              <Link
                key={sketch.src}
                href={sketch.href}
                className={`group block transition-transform duration-300 hover:rotate-0 hover:-translate-y-0.5 ${sketch.tilt}`}
              >
                <div className="photo-frame overflow-hidden rounded-2xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-card">
                    <Image
                      src={sketch.src}
                      alt={sketch.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 220px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="px-1 pt-2 pb-0.5 font-hand text-[16px] leading-tight text-foreground/85 group-hover:text-[#B8522A]">
                    {sketch.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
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
      <article className="surface-card flex h-full flex-col rounded-2xl p-3 transition-all duration-300 group-hover:border-border-hover group-hover:shadow-[0_18px_44px_-16px_rgba(31,28,24,0.2)]">
        <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className={`object-cover transition-all duration-500 ease-out group-hover:scale-[1.018] ${item.crop} ${showVideo ? "opacity-0" : "opacity-100"}`}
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
        <div className="px-0.5 pt-3 pb-0.5">
          <span className="block font-hand text-[16px] leading-none text-[#B8522A]">
            {item.tag}
          </span>
          <h3 className="mt-1 text-[15px] font-medium tracking-[-0.01em] text-foreground decoration-foreground/35 underline-offset-4 group-hover:underline">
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
