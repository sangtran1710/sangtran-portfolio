"use client";

import RndSection from "@/components/home/RndSection";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function PortfolioPageClient() {
  const { locale } = useLanguage();
  const isVi = locale === "vi";
  const workLabel = isVi ? "Dự án Sản xuất" : "Selected work";

  return (
    <div className="min-h-screen bg-background pt-28 pb-16 text-foreground">
      <section className="mx-auto max-w-[960px] px-6 pb-7 sm:px-8">
        <h1 className="font-sans text-[28px] font-medium tracking-[-0.025em] text-foreground sm:text-[34px]">
          {workLabel}
        </h1>
      </section>

      <section className="mx-auto max-w-[960px] px-6 pb-14 sm:px-8 sm:pb-16">
        <h2 className="sr-only">Production projects</h2>
        <ProjectGrid />
      </section>

      <section id="rnd" className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <div className="mb-7">
            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground sm:text-[22px]">
              {isVi ? "Kỹ thuật VFX & R&D" : "Technical VFX & R&D"}
            </h2>
          </div>

          <RndSection />
        </div>
      </section>
    </div>
  );
}
