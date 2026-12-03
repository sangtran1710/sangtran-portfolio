"use client";

import { SOCIALS } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background pt-6 pb-12">
      <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-4 px-6 text-[13px] text-quiet sm:px-8">
        <p className="inline-flex items-baseline gap-2.5 font-sans">
          <span>&copy; {year} Henry Tran</span>
          <span className="font-hand text-[19px] leading-none text-[#B8522A]">Henry.</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans">
          <a
            href={SOCIALS.artstation}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            ArtStation
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="https://www.mobygames.com/person/1553845/tran-minh-sang/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            MobyGames
          </a>
          <span>Senior VFX Artist · Ho Chi Minh City</span>
        </div>
      </div>
    </footer>
  );
}
