import type { Metadata } from "next";
import { Inter, Roboto_Mono, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SkipToContentLink from "@/components/layout/SkipToContentLink";
import PageTransitionWrapper from "@/components/layout/PageTransitionWrapper";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { SITE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const mono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-hand",
  display: "swap",
});

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title: {
    default: SITE.title,
    template: `%s | Henry Tran`,
  },
  description: SITE.description,
  authors: [{ name: "Henry Tran" }],
  keywords: [
    "VFX Artist",
    "Real-time VFX",
    "Unreal Engine",
    "Houdini",
    "HLSL",
    "AAA Games",
    "Niagara",
    "Henry Tran",
    "Game VFX",
    "Technical Artist",
  ],
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
    siteName: "Henry Tran VFX",
    images: [
      {
        url: "/images/og-main.jpg",
        width: 1200,
        height: 630,
        alt: "Henry Tran · Senior VFX Artist Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/images/og-main.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${caveat.variable}`}>
      <body className="flex min-h-screen flex-col font-sans bg-background text-foreground antialiased selection:bg-primary/30">
        <LanguageProvider>
          <SkipToContentLink />
          <Navbar />
          <main id="main" className="relative flex-1">
            <PageTransitionWrapper>{children}</PageTransitionWrapper>
          </main>
          <Footer />
          {process.env.VERCEL && <Analytics />}
        </LanguageProvider>
      </body>
    </html>
  );
}
