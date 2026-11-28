import type { ComponentPropsWithoutRef } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { SITE } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/seo";
import { MathGridBackground } from "@/components/blog/MathVisuals";
import {
  VideoPlayer,
  TextureCard,
  TextureGallery,
  ProductionNotice,
} from "@/components/blog/HoudiniVisuals";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  const image = post.thumbnail || "/images/og-main.jpg";
  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${post.title} article preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [absoluteUrl(image)],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-background pt-28 pb-24 relative overflow-hidden">
      <MathGridBackground />
      <div className="mx-auto max-w-[960px] px-6 sm:px-8 relative z-10">

        {/* Back */}
        <Link
          href="/articles"
          className="inline-flex min-h-11 items-center gap-1.5 text-[13px] text-quiet hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          All VFX studies
        </Link>

        {/* Header */}
        <header className="mb-10 max-w-[68ch]">
          <h1 className="font-sans text-[28px] sm:text-[36px] font-medium text-foreground leading-[1.16] tracking-[-0.025em] mb-4">
            {post.title}
          </h1>

          {/* Meta bar */}
          <div className="flex items-center gap-4 text-[13px] text-muted-foreground border-b border-border pb-8">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            {post.readTime && (
              <>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime} read
                </span>
              </>
            )}
          </div>
        </header>

        {/* MDX Content */}
        <div className="prose prose-stone max-w-[68ch]
          prose-headings:font-medium prose-headings:text-foreground prose-headings:tracking-[-0.02em]
          prose-h2:text-[22px] prose-h2:mt-12 prose-h2:mb-4
          prose-h3:text-[17px] prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-foreground
          prose-p:text-muted-foreground prose-p:leading-[1.7] prose-p:text-[15.5px]
          prose-a:text-[#B8522A] prose-a:no-underline hover:prose-a:text-[#963F1D] hover:prose-a:underline
          prose-strong:text-foreground prose-strong:font-semibold
          prose-code:text-foreground prose-code:bg-section prose-code:border prose-code:border-border prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-[#181715] prose-pre:text-[#F2EFEA] prose-pre:border prose-pre:border-border prose-pre:rounded-xl
          prose-blockquote:border-l-[#D15A2A] prose-blockquote:text-muted-foreground
          prose-hr:border-border
          prose-li:text-muted-foreground prose-li:leading-relaxed
          prose-ul:my-4 prose-ol:my-4
        ">
          <MDXRemote
            source={post.content}
            components={{
              VideoPlayer,
              TextureCard,
              TextureGallery,
              ProductionNotice,
              img: ({ alt, className, ...rest }: ComponentPropsWithoutRef<"img">) => (
                <span className="photo-frame my-2 block overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={alt ?? ""}
                    className={`!my-0 block w-full rounded-xl ${className ?? ""}`}
                    {...rest}
                  />
                </span>
              ),
            }}
          />
        </div>

        <aside className="mt-16 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
          Found something off, or want to compare notes?{" "}
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Question about ${post.title}`)}`}
            className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Email me.
          </a>
        </aside>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border flex items-center justify-between">
          <Link
            href="/articles"
            className="inline-flex min-h-10 items-center gap-1.5 text-[13.5px] text-quiet hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All VFX studies
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex min-h-10 items-center text-[13.5px] text-quiet hover:text-foreground transition-colors"
          >
            View my work &rarr;
          </Link>
        </div>

      </div>
    </div>
  );
}
