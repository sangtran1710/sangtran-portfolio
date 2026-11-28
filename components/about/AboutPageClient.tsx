"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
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
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { locale, copy } = useLanguage();
  const about = getLocalizedAbout(locale);
  const site = getLocalizedSite(locale);

  const socialLinks = [
    { href: SOCIALS.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: SOCIALS.github, icon: Github, label: "GitHub" },
    { href: SOCIALS.behance, icon: BehanceIcon, label: "Behance", custom: true },
    { href: `mailto:${site.email}`, icon: Mail, label: site.email },
  ];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const avatarY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -40]),
    { stiffness: 100, damping: 30 }
  );

  return (
    <div className="min-h-screen bg-background pt-32 text-white">
      <div ref={heroRef} className="relative overflow-hidden pb-16">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground underline-offset-4 hover:text-white hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {copy.common.backToHome}
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
            <motion.div
              className="relative mx-auto lg:mx-0 will-change-transform"
              style={!prefersReducedMotion ? { y: avatarY } : undefined}
            >
              <div className="relative h-64 w-64 overflow-hidden rounded-xl border border-white/10 bg-section sm:h-72 sm:w-72 lg:h-80 lg:w-75">
                <Image
                  src={about.portraitImage || "/images/Portrait/avatar.webp"}
                  alt="Henry Tran"
                  fill
                  unoptimized
                  priority
                  className="object-cover object-[center_38%] brightness-[0.92] contrast-[1.04] saturate-[0.94]"
                  sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 300px"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-background/20"
                />
              </div>
            </motion.div>

            <div>
              <h1 className="mb-4 font-sans text-4xl font-normal tracking-tight text-white sm:text-7xl">
                Henry Tran
              </h1>
              <p className="mb-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-xl">
                {copy.about.shortBio}
              </p>

              <div className="mb-8 flex flex-wrap items-center gap-4 text-[13px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {about.location}
                </span>
                <span className="hidden sm:inline-block h-3.5 w-px bg-border" />
                <div className="flex items-center gap-4">
                  {socialLinks.map(({ href, icon: Icon, label, custom }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="text-muted-foreground transition-colors hover:text-white"
                      aria-label={label}
                      title={label}
                    >
                      {custom ? <BehanceIcon /> : <Icon className="h-4 w-4" />}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <Button
                  asChild
                  size="lg"
                  className="gap-2 rounded-md border-0 bg-primary font-medium text-background hover:bg-primary-hover"
                >
                  <a href={SOCIALS.resume} target="_blank" rel="noopener noreferrer">
                    {copy.about.downloadResume}
                    <Download className="h-4 w-4" />
                  </a>
                </Button>
                <Link
                  href="/portfolio"
                  className="text-base text-white underline-offset-4 hover:underline"
                >
                  {copy.about.viewPortfolio} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AboutDetails />
    </div>
  );
}
