"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { HandArrowDown, HandUnderline } from "@/components/ui/HandDrawn";
import { mediaUrl, prefersSaveData } from "@/lib/media";

const subscribe = () => () => {};

const HERO_MONTAGE_CUES = [
  { time: 0, label: "Marvel's Wolverine · Combat & Energy VFX" },
  { time: 2.5, label: "Marvel's Spider-Man 2 · Destruction & Fire" },
  { time: 5.3, label: "Fortnite: Remix Finale · Stylized Niagara" },
  { time: 8.0, label: "New World: Aeternum · Arcane Rift VFX" },
  { time: 10.7, label: "Until Dawn Remake · Atmosphere & Wetness" },
  { time: 13.1, label: "Celestial Legion · UE5 Niagara Study" },
] as const;

export default function HeroSection() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const prefersReducedMotion = useReducedMotion();
  const showLoopVideo = mounted && !prefersReducedMotion && !prefersSaveData();
  const [activeCueIndex, setActiveCueIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(rgba(34,30,26,0.12)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_72%_70%_at_50%_35%,#000_25%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[960px] px-6 sm:px-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_172px] md:items-center md:gap-8">
          <div>
            <div className="inline-flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-full border border-foreground/15 bg-section">
                <Image
                  src="/images/Portrait/avatar.webp"
                  alt="Henry Tran"
                  fill
                  priority
                  unoptimized
                  sizes="36px"
                  className="object-cover object-[center_28%]"
                />
              </div>
              <p className="text-[13.5px] font-medium text-muted-foreground">
                Hi, I&apos;m Henry · Senior VFX Artist in Ho Chi Minh City
              </p>
            </div>

            <h1 className="mt-4 max-w-[24ch] font-sans text-[28px] font-medium leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[38px]">
              I craft{" "}
              <span className="relative inline-block">
                real-time VFX
                <HandUnderline className="absolute -bottom-1.5 left-0 h-2.5 w-full" />
              </span>
              , shaders, and destruction for AAA games.
            </h1>

            <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.68] text-muted-foreground [text-wrap:pretty]">
              Mostly fire, storms, impacts, and tools that feel great to play. Shipped work across{" "}
              <span className="font-medium text-foreground">Marvel&apos;s Wolverine</span>,{" "}
              <span className="font-medium text-foreground">Marvel&apos;s Spider-Man 2</span>,{" "}
              <span className="font-medium text-foreground">Fortnite</span>, and{" "}
              <span className="font-medium text-foreground">New World: Aeternum</span>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[13.5px]">
              <Link
                href="/showreel"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-foreground px-4 font-medium text-background shadow-sm transition-colors hover:bg-foreground/90"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Watch showreel</span>
                <span className="tabular-nums text-background/65">0:41</span>
              </Link>
              <Link
                href="/about"
                className="surface-card inline-flex h-10 items-center justify-center rounded-lg px-4 font-medium text-foreground transition-colors hover:border-border-hover"
              >
                About &amp; résumé
              </Link>
              <span className="ml-2 hidden items-center gap-1.5 text-[#B8522A] sm:inline-flex">
                <span className="font-hand text-[19px] leading-none">a few favorites</span>
                <HandArrowDown className="h-6 w-6 translate-y-1.5" />
              </span>
            </div>
          </div>

          <div className="photo-frame relative hidden aspect-square w-[172px] rotate-[2deg] justify-self-end overflow-hidden rounded-2xl select-none transition-transform duration-300 hover:rotate-0 md:block" aria-hidden="true">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#F1ECE1]">
              <Image
                src="/images/craft/hero-vfx-doodle.jpg"
                alt=""
                fill
                priority
                sizes="172px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <Link
          href="/showreel"
          aria-label="Watch full VFX showreel"
          className="media-frame group relative mt-8 block aspect-[16/9] w-full overflow-hidden rounded-2xl transition-all duration-300 hover:border-foreground/25 hover:shadow-[0_18px_46px_-16px_rgba(31,28,24,0.24)]"
        >
          <Image
            src="/images/hero-wolverine-night-assault.webp"
            alt="Marvel's Wolverine real-time VFX showcase"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover object-[50%_30%] transition-transform duration-500 ease-out group-hover:scale-[1.01]"
          />
          {showLoopVideo && (
            <video
              src={mediaUrl("/video/previews/hero-montage.mp4")}
              poster="/images/hero-wolverine-night-assault.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              onTimeUpdate={(event) => {
                const t = event.currentTarget.currentTime;
                let idx = 0;
                for (let i = HERO_MONTAGE_CUES.length - 1; i >= 0; i -= 1) {
                  if (t >= HERO_MONTAGE_CUES[i].time) {
                    idx = i;
                    break;
                  }
                }
                setActiveCueIndex((prev) => (prev === idx ? prev : idx));
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_30%]"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent"
          />
          <div className="pointer-events-none absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/60 px-2.5 py-1 text-[12px] text-white/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              {showLoopVideo
                ? HERO_MONTAGE_CUES[activeCueIndex].label
                : "Showreel preview · In-engine VFX"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/60 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-black">
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              Full reel (0:41)
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
