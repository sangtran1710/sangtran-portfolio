"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { HandSparkle } from "@/components/ui/HandDrawn";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SITE, SOCIALS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { copy } = useLanguage();

  const desktopLinks = [
    { href: "/portfolio", label: "Work" },
    { href: "/showreel", label: "Showreel" },
    { href: "/articles", label: "Studies" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const mobileLinks = [
    { href: "/", label: "Home" },
    ...desktopLinks,
  ];

  const isRouteActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href === "/articles"
        ? pathname.startsWith("/articles") || pathname.startsWith("/blog")
        : href === "/portfolio"
          ? pathname.startsWith("/portfolio") || pathname.startsWith("/projects") || pathname.startsWith("/rnd")
          : pathname.startsWith(href);

  const prefetchRoute = (href: string) => {
    if (href.endsWith(".html")) return;
    router.prefetch(href.split("#")[0]);
  };

  useEffect(() => {
    const warmNavigation = () => {
      ["/", "/portfolio", "/about", "/showreel", "/articles", "/contact"].forEach((href) =>
        router.prefetch(href)
      );
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(warmNavigation, { timeout: 1200 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = setTimeout(warmNavigation, 350);
    return () => clearTimeout(timeoutId);
  }, [router]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-foreground/[0.07] bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          aria-label="Henry Tran, home"
          className="inline-flex min-h-11 items-center font-sans text-[14.5px] font-medium tracking-[-0.01em] text-foreground outline-none transition-colors hover:text-foreground/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <span>Henry Tran</span>
          <HandSparkle className="ml-1.5 h-3.5 w-3.5 text-[#D15A2A]" />
        </Link>

        <nav className="hidden items-center gap-1.5 sm:flex" aria-label="Primary navigation">
          {desktopLinks.map(({ href, label }) => {
            const isActive = isRouteActive(href);
            return (
              <Link
                key={href}
                href={href}
                prefetch={true}
                onMouseEnter={() => prefetchRoute(href)}
                onFocus={() => prefetchRoute(href)}
                className={cn(
                  "inline-flex h-8 items-center rounded-md px-3 text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  isActive
                    ? "bg-foreground/[0.08] font-medium text-foreground"
                    : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="sm:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label={copy.nav.openMenu}
              className="min-h-11 min-w-11 rounded-md text-foreground hover:bg-section"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 border-border bg-background p-0 text-foreground">
            <SheetTitle className="sr-only">Navigation menu</SheetTitle>
            <div className="flex flex-col gap-1 px-6 pt-20">
              {mobileLinks.map(({ href, label }) => {
                const isActive = isRouteActive(href);
                return (
                  <Link
                    key={label}
                    href={href}
                    prefetch={true}
                    onTouchStart={() => prefetchRoute(href)}
                    onFocus={() => prefetchRoute(href)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-md px-2 text-[15px] transition-colors",
                      isActive
                        ? "bg-foreground/[0.07] font-medium text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {label}
                  </Link>
                );
              })}
              <a
                href={SOCIALS.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center rounded-md px-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {copy.nav.resume}
              </a>

              <div className="mt-8 flex flex-col gap-3 rounded-xl bg-foreground/[0.04] p-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-sans text-[13px] text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground"
                >
                  {SITE.email}
                </a>
                <div className="flex items-center gap-2 pt-0.5 text-[12.5px] text-muted-foreground">
                  <a
                    href={SOCIALS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-foreground/[0.05] px-2.5 py-1 transition-colors hover:bg-foreground/[0.09] hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={SOCIALS.artstation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-foreground/[0.05] px-2.5 py-1 transition-colors hover:bg-foreground/[0.09] hover:text-foreground"
                  >
                    ArtStation
                  </a>
                  <a
                    href={SOCIALS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-foreground/[0.05] px-2.5 py-1 transition-colors hover:bg-foreground/[0.09] hover:text-foreground"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
