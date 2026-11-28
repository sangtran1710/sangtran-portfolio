"use client";

import Link from "next/link";
import { HandFlameDoodle } from "@/components/ui/HandDrawn";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedSite } from "@/lib/portfolio-content";
import { SOCIALS } from "@/data/portfolio";

export default function ProfileSection() {
  const { locale } = useLanguage();
  const site = getLocalizedSite(locale);
  const isVi = locale === "vi";

  return (
    <section id="profile" className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-[960px] px-6 sm:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.15fr_1fr]">
            <div>
              <h2 className="font-sans text-[18px] font-medium tracking-[-0.015em] text-foreground">
                {isVi ? "Giới thiệu" : "About"}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-muted-foreground">
                {isVi
                  ? "Làm việc tại TP. Hồ Chí Minh trên Unreal Engine và các engine nội bộ. Chuyên về hiệu ứng chiến đấu thời gian thực, pipeline phá hủy và công cụ Niagara & Houdini giữ được độ rõ nét trong gameplay."
                  : "Based in Ho Chi Minh City, working across Unreal Engine and proprietary engines. I build real-time combat effects, destruction pipelines, and custom Niagara & Houdini tooling that stay readable in gameplay."}
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex h-9 items-center rounded-lg border border-foreground/[0.1] bg-foreground/[0.04] px-3.5 text-[13px] font-medium text-foreground transition-colors hover:border-border-hover hover:bg-foreground/[0.08]"
              >
                {isVi ? "Xem kinh nghiệm & CV →" : "More about me & résumé →"}
              </Link>
            </div>

            <div>
              <h3 className="font-sans text-[18px] font-medium tracking-[-0.015em] text-foreground">
                {isVi ? "Dự án đã ghi danh" : "Verified credits"}
              </h3>
              <ul className="mt-3.5 space-y-2.5 font-sans text-[13.5px]">
                <li className="flex items-baseline justify-between gap-4 rounded-lg bg-foreground/[0.035] px-3.5 py-2.5">
                  <span className="font-medium text-foreground">Marvel&apos;s Wolverine</span>
                  <span className="tabular-nums text-muted-foreground">Senior VFX Artist · 2026</span>
                </li>
                <li className="flex items-baseline justify-between gap-4 rounded-lg bg-foreground/[0.035] px-3.5 py-2.5">
                  <span className="font-medium text-foreground">Marvel&apos;s Spider-Man 2</span>
                  <span className="tabular-nums text-muted-foreground">FX Artist · 2023</span>
                </li>
              </ul>
              <div className="mt-3.5">
                <a
                  href="https://www.mobygames.com/person/1553845/tran-minh-sang/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[12.5px] text-muted-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/60"
                >
                  MobyGames profile (ID 1553845) ↗
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <HandFlameDoodle className="h-7 w-7 shrink-0" />
              <span className="font-hand text-[20px] leading-none text-[#B8522A]">Say hi!</span>
              <a
                id="contact"
                href={`mailto:${site.email}`}
                className="inline-block max-w-full break-all font-sans text-[15px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                {site.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[13px]">
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={SOCIALS.artstation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                ArtStation
              </a>
              <a
                href="https://www.mobygames.com/person/1553845/tran-minh-sang/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                MobyGames
              </a>
              <a
                href={SOCIALS.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                Behance
              </a>
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
