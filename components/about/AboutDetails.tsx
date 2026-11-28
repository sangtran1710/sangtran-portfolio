"use client";

import Image from "next/image";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import FeaturedCreditsSection from "@/components/about/FeaturedCreditsSection";
import ClientEndorsementsSection from "@/components/about/ClientEndorsementsSection";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedSkillGroups } from "@/lib/portfolio-content";

export default function AboutDetails() {
  const { locale, copy } = useLanguage();
  const skillGroups = getLocalizedSkillGroups(locale);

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

      <section className="mb-12">
        <div className="mb-6">
          <h2 className="font-sans text-[19px] font-medium tracking-[-0.02em] text-foreground sm:text-[20px]">
            {locale === "vi" ? "Văn hóa Studio & Hoạt động nhóm" : "Studio Life & Team Culture"}
          </h2>
          <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">
            {locale === "vi"
              ? "Những khoảnh khắc gắn kết cùng đồng đội tại Sparx* - A Virtuos Studio (2022–2023)."
              : "Moments of collaboration and milestones with the Sparx* crew (2022–2023)."}
          </p>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-12">
          <figure className="flex flex-col md:col-span-7">
            <div className="photo-frame w-full rounded-2xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-section">
                <Image
                  src="/images/Portrait/sparx-teambuilding.webp"
                  alt="Sparx* Studio Beach Team Building"
                  fill
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.015]"
                  sizes="(max-width: 768px) 100vw, 560px"
                />
              </div>
            </div>
            <figcaption className="pt-3">
              <h3 className="text-[14.5px] font-medium text-foreground">
                {locale === "vi" ? "Team Building bãi biển" : "Studio Beach Team Building"}
              </h3>
              <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
                {locale === "vi"
                  ? "Tinh thần đồng đội và hoạt động bãi biển cùng anh em đội ngũ sản xuất và VFX tại Sparx* - A Virtuos Studio."
                  : "Team spirit & beach challenges with the Sparx* production & VFX crew."}
              </p>
            </figcaption>
          </figure>

          <div className="grid grid-cols-2 gap-4 md:col-span-5">
            <figure className="flex flex-col">
              <div className="photo-frame w-full rounded-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-section">
                  <Image
                    src="/images/Portrait/sparx-birthday.webp"
                    alt="Sparx* Birthday Card"
                    fill
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.015]"
                    sizes="(max-width: 768px) 50vw, 220px"
                  />
                </div>
              </div>
              <figcaption className="pt-2.5">
                <h3 className="text-[14px] font-medium text-foreground">
                  {locale === "vi" ? "Sinh nhật tại studio" : "Studio Birthday"}
                </h3>
                <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">
                  {locale === "vi"
                    ? "Món quà và lời chúc viết tay ấm áp từ đồng nghiệp."
                    : "Handwritten card & gift box from studio teammates."}
                </p>
              </figcaption>
            </figure>

            <figure className="flex flex-col">
              <div className="photo-frame w-full rounded-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-section">
                  <Image
                    src="/images/Portrait/sparx-yearend.webp"
                    alt="Sparx* Year-End Gala"
                    fill
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.015]"
                    sizes="(max-width: 768px) 50vw, 220px"
                  />
                </div>
              </div>
              <figcaption className="pt-2.5">
                <h3 className="text-[14px] font-medium text-foreground">
                  {locale === "vi" ? "Tiệc tất niên 2023" : "Year-End Gala 2023"}
                </h3>
                <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">
                  {locale === "vi"
                    ? "Ăn mừng hoàn thành các cột mốc dự án AAA lớn."
                    : "Celebrating AAA project wraps and milestone deliveries."}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
