"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import FeaturedCreditsSection from "@/components/about/FeaturedCreditsSection";
import ClientEndorsementsSection from "@/components/about/ClientEndorsementsSection";
import { HandFlameDoodle } from "@/components/ui/HandDrawn";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedSite, getLocalizedSkillGroups } from "@/lib/portfolio-content";

export default function AboutDetails() {
  const { locale, copy } = useLanguage();
  const skillGroups = getLocalizedSkillGroups(locale);
  const site = getLocalizedSite(locale);
  const isVi = locale === "vi";
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = site.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopied(ok);
        if (ok) window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div className="mx-auto max-w-[960px] px-6 py-10 text-muted-foreground sm:px-8">
      <section className="mb-16">
        <h2 className="mb-7 font-sans text-[19px] font-medium tracking-[-0.02em] text-foreground sm:text-[20px]">
          {copy.about.experience}
        </h2>
        <ExperienceTimeline />
      </section>

      <section className="mb-16">
        <FeaturedCreditsSection />
      </section>

      <section className="mb-16">
        <ClientEndorsementsSection />
      </section>

      <section className="mb-16">
        <h2 className="mb-6 font-sans text-[19px] font-medium tracking-[-0.02em] text-foreground sm:text-[20px]">
          {copy.about.skillsAndTools}
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.name} className="surface-card rounded-xl p-4 sm:p-5">
              <dt className="font-sans text-[12.5px] font-medium text-muted-foreground">
                {group.name}
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-foreground">
                {group.skills.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.02em] text-foreground sm:text-[20px]">
              {isVi ? "Văn hóa Studio & Hoạt động nhóm" : "Studio Life & Team Culture"}
            </h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">
              {isVi
                ? "Những khoảnh khắc gắn kết cùng đồng đội tại Sparx* - A Virtuos Studio (2022–2023)."
                : "Moments of collaboration and milestones with the Sparx* crew (2022–2023)."}
            </p>
          </div>
          <span className="font-hand text-[17px] leading-none text-[#B8522A]">
            {isVi ? "ảnh kỷ niệm" : "from the studio"}
          </span>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-12">
          <figure className="group flex flex-col md:col-span-7">
            <div className="photo-frame w-full -rotate-[0.8deg] rounded-2xl transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-0.5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-section">
                <Image
                  src="/images/Portrait/sparx-teambuilding.webp"
                  alt="Sparx* Studio Beach Team Building"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                  sizes="(max-width: 768px) 100vw, 560px"
                />
              </div>
              <p className="px-1 pt-2.5 pb-0.5 font-hand text-[17px] leading-tight text-foreground/85">
                {isVi ? "Team Building bãi biển · Sparx*" : "Studio Beach Team Building"}
              </p>
            </div>
            <figcaption className="pt-2.5">
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {isVi
                  ? "Tinh thần đồng đội và hoạt động bãi biển cùng anh em đội ngũ sản xuất và VFX tại Sparx* - A Virtuos Studio."
                  : "Team spirit & beach challenges with the Sparx* production & VFX crew."}
              </p>
            </figcaption>
          </figure>

          <div className="grid grid-cols-2 gap-4 md:col-span-5">
            <figure className="group flex flex-col">
              <div className="photo-frame w-full rotate-[1.2deg] rounded-2xl transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-0.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-section">
                  <Image
                    src="/images/Portrait/sparx-birthday.webp"
                    alt="Sparx* Birthday Card"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                    sizes="(max-width: 768px) 50vw, 220px"
                  />
                </div>
                <p className="px-1 pt-2 pb-0.5 font-hand text-[16px] leading-tight text-foreground/85">
                  {isVi ? "Sinh nhật tại studio" : "Studio Birthday"}
                </p>
              </div>
              <figcaption className="pt-2.5">
                <p className="text-[12.5px] leading-snug text-muted-foreground">
                  {isVi
                    ? "Món quà và lời chúc viết tay ấm áp từ đồng nghiệp."
                    : "Handwritten card & gift box from studio teammates."}
                </p>
              </figcaption>
            </figure>

            <figure className="group flex flex-col">
              <div className="photo-frame w-full -rotate-[1deg] rounded-2xl transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-0.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-section">
                  <Image
                    src="/images/Portrait/sparx-yearend.webp"
                    alt="Sparx* Year-End Gala"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                    sizes="(max-width: 768px) 50vw, 220px"
                  />
                </div>
                <p className="px-1 pt-2 pb-0.5 font-hand text-[16px] leading-tight text-foreground/85">
                  {isVi ? "Tiệc tất niên 2023" : "Year-End Gala 2023"}
                </p>
              </div>
              <figcaption className="pt-2.5">
                <p className="text-[12.5px] leading-snug text-muted-foreground">
                  {isVi
                    ? "Ăn mừng hoàn thành các cột mốc dự án AAA lớn."
                    : "Celebrating AAA project wraps and milestone deliveries."}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-label="Direct contact" className="mb-4">
        <div className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <div className="flex items-center gap-2">
              <HandFlameDoodle className="h-6 w-6 shrink-0" />
              <span className="font-hand text-[20px] leading-none text-[#B8522A]">Say hi!</span>
            </div>
            <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-muted-foreground">
              {isVi
                ? "Sẵn sàng trao đổi cho vị trí Senior VFX Artist remote, hợp tác shader hoặc technical art."
                : "Open to senior remote VFX roles, real-time shaders, and technical art collaboration."}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${site.email}`}
                className="font-sans text-[14.5px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-7 items-center gap-1.5 rounded-md border border-foreground/[0.12] bg-background/70 px-2.5 text-[12px] text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#B8522A]" aria-hidden="true" />
                    <span className="font-hand text-[15px] leading-none text-[#B8522A]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-foreground px-4 text-[13.5px] font-medium text-background shadow-sm transition-colors hover:bg-foreground/90"
          >
            {isVi ? "Liên hệ ngay →" : "Get in touch →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
