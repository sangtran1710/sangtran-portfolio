"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedAchievementCredits } from "@/lib/portfolio-content";

export default function FeaturedCreditsSection() {
  const { locale, copy } = useLanguage();
  const credits = getLocalizedAchievementCredits(locale);

  if (!credits.length) return null;

  return (
    <section id="featured-credits" className="mb-20">
      <h2 className="mb-2 font-sans text-2xl font-normal tracking-tight text-white sm:text-3xl">
        {copy.about.featuredCredits}
      </h2>
      <p className="mb-6 max-w-2xl text-sm leading-6 text-muted-foreground">
        {copy.about.featuredCreditsBody}
      </p>

      {/* Official MobyGames Verified Profile Card */}
      <div className="mb-10 overflow-hidden rounded-xl border border-border bg-section p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-center">
          <div>
            <p className="font-sans text-[13px] text-muted-foreground">
              MobyGames · ID 1553845
            </p>

            <h3 className="mt-2 font-sans text-2xl font-normal tracking-tight text-white sm:text-3xl">
              Tran Minh Sang · Game credits
            </h3>

            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
              {locale === "vi"
                ? "Chứng thực hồ sơ nhà phát triển trên cơ sở dữ liệu game MobyGames quốc tế với 2 tựa game AAA từ Insomniac Games & PlayStation Studios."
                : "Find my game credits on MobyGames under Tran Minh Sang."}
            </p>

            <ul className="mt-4 divide-y divide-border/50 border-y border-border/50 text-xs sm:text-sm text-foreground">
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span className="font-medium text-white">Marvel&apos;s Wolverine</span>
                <span className="text-muted-foreground">Senior VFX Artists · 2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span className="font-medium text-white">Marvel&apos;s Spider-Man 2</span>
                <span className="text-muted-foreground">FX Artists · 2023</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://www.mobygames.com/person/1553845/tran-minh-sang/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:border-primary/60 hover:text-primary"
              >
                <span>{locale === "vi" ? "Mở hồ sơ trên MobyGames" : "View MobyGames profile"}</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border/80 bg-background">
            <Image
              src="/images/achivements/mobygames-profile.webp"
              alt="MobyGames Verified Profile — Tran Minh Sang"
              fill
              className="object-cover object-top brightness-[0.82] contrast-[1.04] saturate-[0.9]"
              sizes="(max-width: 1024px) 100vw, 320px"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-background/20 ring-1 ring-inset ring-white/10"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {credits.map((item, index) => (
          <div key={`${item.image}-${index}`}>
            <article className="overflow-hidden rounded-xl border border-border/70 bg-section">
              <div className="relative aspect-[3/4] border-b border-border/70 bg-background">
                <Image
                  src={item.image}
                  alt={item.title ?? "Credit"}
                  fill
                  className="object-contain brightness-[0.93]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              {(item.title || item.subtitle) && (
                <div className="p-4">
                  {item.title && (
                    <p className="text-sm font-medium text-white">
                      {item.title}
                    </p>
                  )}
                  {item.subtitle && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
