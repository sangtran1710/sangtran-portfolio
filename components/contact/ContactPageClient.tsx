"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { HandFlameDoodle } from "@/components/ui/HandDrawn";
import { SOCIALS, SITE } from "@/data/portfolio";

const links = [
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "Résumé (PDF)", href: SOCIALS.resume },
  { label: "ArtStation", href: SOCIALS.artstation },
  { label: "MobyGames", href: "https://www.mobygames.com/person/1553845/tran-minh-sang/" },
  { label: "Behance", href: SOCIALS.behance },
  { label: "GitHub", href: SOCIALS.github },
];

export default function ContactPageClient() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = SITE.email;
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
    <div className="min-h-screen bg-background pt-28 pb-20 text-foreground">
      <div className="mx-auto max-w-[960px] px-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-[13px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Home
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-sans text-[28px] font-medium tracking-[-0.025em] text-foreground sm:text-[34px]">
                Contact
              </h1>
              <span className="inline-flex items-center gap-1.5 pt-1 text-[#B8522A]">
                <HandFlameDoodle className="h-7 w-7" />
                <span className="font-hand text-[22px] leading-none">Say hi!</span>
              </span>
            </div>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              Email is the fastest way to reach me for Senior VFX roles, real-time shaders, or technical art collaboration.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-block max-w-full break-all font-sans text-[18px] font-medium tracking-tight text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground sm:text-[22px]"
              >
                {SITE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="surface-card inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-2 font-sans text-[13px] text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
                    <span className="font-medium text-foreground">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-7 text-[13px] text-muted-foreground">
              Ho Chi Minh City, Vietnam · APAC (GMT+7)
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-[13px] text-foreground/85">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
              Open to senior remote VFX &amp; technical art roles
            </p>
          </div>

          <nav aria-label="Contact links" className="space-y-2.5 lg:mt-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex h-12 items-center justify-between rounded-xl px-4 text-[14px] text-foreground transition-colors hover:border-border-hover"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-[13px] text-quiet">↗</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
