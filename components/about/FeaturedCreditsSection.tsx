"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedAchievementCredits } from "@/lib/portfolio-content";

export default function FeaturedCreditsSection() {
  const { locale, copy } = useLanguage();
  const credits = getLocalizedAchievementCredits(locale);

  if (!credits.length) return null;

  return (
    <section id="featured-credits" className="mb-14">
      <div className="mb-1.5 flex items-baseline gap-3">
        <h2 className="font-sans text-[19px] font-medium tracking-[-0.02em] text-foreground sm:text-[20px]">
          {copy.about.featuredCredits}
        </h2>
        <span className="font-hand text-[18px] leading-none text-[#B8522A]">
          {locale === "vi" ? "tựa game đã phát hành" : "shipped titles"}
        </span>
      </div>
      <p className="mb-6 max-w-2xl text-[13.5px] leading-6 text-muted-foreground">
        {copy.about.featuredCreditsBody}
      </p>

      <div className="surface-card mb-8 overflow-hidden rounded-xl p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_280px] lg:items-center">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="font-sans text-[12.5px] text-muted-foreground">
                MobyGames · ID 1553845
              </p>
              <span className="inline-block rotate-[-4deg] rounded-full border border-dashed border-[#C85324]/60 px-2.5 py-0.5 font-hand text-[15px] leading-none text-[#B8522A]">
                Verified
              </span>
            </div>

            <h3 className="mt-1.5 font-sans text-[17px] font-medium tracking-[-0.01em] text-foreground">
              Tran Minh Sang · Game credits
            </h3>

            <p className="mt-1.5 max-w-[60ch] text-[13.5px] leading-relaxed text-muted-foreground">
              {locale === "vi"
                ? "Chứng thực hồ sơ nhà phát triển trên cơ sở dữ liệu game MobyGames quốc tế với 2 tựa game AAA từ Insomniac Games & PlayStation Studios."
                : "Find my game credits on MobyGames under Tran Minh Sang."}
            </p>

            <ul className="mt-4 space-y-2 text-[13px] text-foreground">
              <li className="flex items-baseline justify-between gap-4 rounded-lg bg-foreground/[0.035] px-3 py-2">
                <span className="font-medium text-foreground">Marvel&apos;s Wolverine</span>
                <span className="tabular-nums text-muted-foreground">Senior VFX Artists · 2026</span>
              </li>
              <li className="flex items-baseline justify-between gap-4 rounded-lg bg-foreground/[0.035] px-3 py-2">
                <span className="font-medium text-foreground">Marvel&apos;s Spider-Man 2</span>
                <span className="tabular-nums text-muted-foreground">FX Artists · 2023</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://www.mobygames.com/person/1553845/tran-minh-sang/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-foreground/[0.1] bg-foreground/[0.04] px-4 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-border-hover hover:bg-foreground/[0.08]"
              >
                <span>{locale === "vi" ? "Mở hồ sơ trên MobyGames" : "View MobyGames profile"}</span>
              </a>
              <a
                href="https://www.artstation.com/minhsang11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-foreground/[0.1] bg-foreground/[0.04] px-4 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-border-hover hover:bg-foreground/[0.08]"
              >
                <span>{locale === "vi" ? "Xem portfolio trên ArtStation" : "View ArtStation portfolio"}</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-card">
            <Image
              src="/images/achivements/mobygames-profile.webp"
              alt="MobyGames Verified Profile · Tran Minh Sang"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 280px"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {credits.map((item, index) => (
          <div key={`${item.image}-${index}`}>
            <article className="surface-card overflow-hidden rounded-xl p-2.5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-foreground/10 bg-[#161514]">
                <Image
                  src={item.image}
                  alt={item.title ?? "Credit"}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                />
              </div>
              {(item.title || item.subtitle) && (
                <div className="px-1 pt-3 pb-1">
                  {item.title && (
                    <p className="text-[14px] font-medium text-foreground">
                      {item.title}
                    </p>
                  )}
                  {item.subtitle && (
                    <p className="mt-0.5 text-[12.5px] text-muted-foreground">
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
