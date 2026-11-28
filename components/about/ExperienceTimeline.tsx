"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedExperiences } from "@/lib/portfolio-content";

export default function ExperienceTimeline() {
  const { locale } = useLanguage();
  const experiences = getLocalizedExperiences(locale);

  return (
    <ol className="divide-y divide-border/60 border-y border-border/60">
      {experiences.map((exp, i) => (
        <li key={i} className="py-6 first:pt-5 last:pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h3 className="text-base font-medium text-white">{exp.role}</h3>
              <span className="text-sm text-muted-foreground">· {exp.company}</span>
            </div>
            <span className="text-[13px] font-sans text-muted-foreground">
              {exp.duration}
            </span>
          </div>

          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            {exp.responsibilities[0]}
          </p>

          <p className="mt-2 text-[13px] font-sans text-muted-foreground/80">
            {exp.technologies}
          </p>
        </li>
      ))}
    </ol>
  );
}
