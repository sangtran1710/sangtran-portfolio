"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AboutDetails from "@/components/about/AboutDetails";
import { SOCIALS } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  getLocalizedAbout,
  getLocalizedSite,
} from "@/lib/portfolio-content";

const BehanceIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.202.836 1.989 2.134 1.989.93 0 1.524-.406 1.720-1H23.726zm-7.714-3.99h4.229c-.108-1.14-.71-1.99-2.013-1.99-1.28 0-1.994.717-2.216 1.99zM3 15.997h4.5c1.396 0 2.2-.628 2.2-1.706 0-1.14-.748-1.694-2.2-1.694H3v3.4zm0-5.997h4.1c1.244 0 2.05-.508 2.05-1.66C9.15 7.138 8.39 6.6 7.1 6.6H3V10z" />
  </svg>
);

export default function AboutPageClient() {
  const { locale, copy } = useLanguage();
  const about = getLocalizedAbout(locale);
  const site = getLocalizedSite(locale);

  const socialLinks = [
    { href: SOCIALS.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: SOCIALS.github, icon: Github, label: "GitHub" },
    { href: SOCIALS.behance, icon: BehanceIcon, label: "Behance", custom: true },
    { href: `mailto:${site.email}`, icon: Mail, label: site.email },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-28 text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(rgba(34,30,26,0.12)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_72%_70%_at_50%_35%,#000_25%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[960px] px-6 pb-12 sm:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex min-h-11 items-center gap-1.5 text-[13px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {copy.common.backToHome}
        </Link>

        <div className="grid items-center gap-8 sm:grid-cols-[156px_minmax(0,1fr)] sm:gap-9 md:grid-cols-[156px_minmax(0,1fr)_168px]">
          <div className="photo-frame w-fit -rotate-[1.5deg] rounded-2xl transition-transform duration-300 hover:rotate-0">
            <div className="relative h-44 w-36 overflow-hidden rounded-xl bg-section">
              <Image
                src={about.portraitImage || "/images/Portrait/avatar.webp"}
                alt="Henry Tran"
                fill
                unoptimized
                priority
                className="object-cover object-[center_38%]"
                sizes="144px"
              />
            </div>
            <p className="px-1 pt-2 pb-0.5 font-hand text-[16px] leading-tight text-foreground/85">
              Henry · HCMC
            </p>
          </div>

          <div>
            <h1 className="font-sans text-[28px] font-medium tracking-[-0.025em] text-foreground sm:text-[36px]">
              Henry Tran
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {copy.about.shortBio}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {about.location}
              </span>
              <span className="hidden h-3.5 w-px bg-border sm:inline-block" />
              <div className="flex items-center gap-4">
                {socialLinks.map(({ href, icon: Icon, label, custom }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={label}
                    title={label}
                  >
                    {custom ? <BehanceIcon /> : <Icon className="h-4 w-4" />}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Button
                asChild
                className="h-10 gap-2 rounded-md border-0 bg-foreground px-4 text-[13.5px] font-medium text-background hover:bg-foreground/85"
              >
                <a href={SOCIALS.resume} target="_blank" rel="noopener noreferrer">
                  {copy.about.downloadResume}
                  <Download className="h-4 w-4" />
                </a>
              </Button>
              <Link
                href="/portfolio"
                className="inline-flex min-h-10 items-center text-[13.5px] text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground/70"
              >
                {copy.about.viewPortfolio} →
              </Link>
            </div>
          </div>

          <div
            className="photo-frame relative hidden aspect-square w-[168px] rotate-[2deg] justify-self-end overflow-hidden rounded-2xl select-none transition-transform duration-300 hover:rotate-0 md:block"
            aria-hidden="true"
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#F1ECE1]">
              <Image
                src="/images/craft/about-vfx-desk.jpg"
                alt=""
                fill
                priority
                sizes="168px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <AboutDetails />
      </div>
    </div>
  );
}
