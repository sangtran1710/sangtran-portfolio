"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedExperiences } from "@/lib/portfolio-content";

export default function ExperienceTimeline() {
  const { locale } = useLanguage();
  const experiences = getLocalizedExperiences(locale);

  return (
    <ol className="space-y-7">
      {experiences.map((exp, i) => (
        <li key={i} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[156px_minmax(0,1fr)] sm:gap-8">
          <span className="font-sans text-[13px] tabular-nums text-quiet sm:pt-0.5">
            {exp.duration.replace(" - ", " · ")}
          </span>

          <div>
            <h3 className="text-[15.5px] font-medium text-foreground">
              {exp.role}{" "}
              <span className="font-normal text-muted-foreground">at {exp.company}</span>
            </h3>

            <p className="mt-1.5 max-w-[60ch] text-[14px] leading-[1.65] text-muted-foreground [text-wrap:pretty]">
              {exp.responsibilities[0]}
            </p>

            <p className="mt-2 text-[12.5px] text-quiet">
              {exp.technologies.split(", ").join(" · ")}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
