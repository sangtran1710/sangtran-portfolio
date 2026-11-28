"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedExperiences } from "@/lib/portfolio-content";

export default function ExperienceTimeline() {
  const { locale } = useLanguage();
  const experiences = getLocalizedExperiences(locale);

  return (
    <ol className="relative space-y-8 border-l border-dashed border-foreground/20 pl-6 sm:pl-7">
      {experiences.map((exp, i) => {
        const isCurrent = /present|hiện tại/i.test(exp.duration);
        return (
          <li key={i} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-background sm:-left-[33px] ${
                isCurrent ? "bg-[#C85324]" : "bg-foreground/35"
              }`}
            />

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-7">
              <span className="font-sans text-[13px] font-medium tabular-nums text-quiet sm:pt-0.5">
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

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {exp.technologies.split(", ").map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-section/70 px-2 py-0.5 text-[11.5px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
