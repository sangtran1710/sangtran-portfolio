"use client";

import Image from "next/image";
import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";
import { useLanguage } from "@/components/providers/LanguageProvider";

const articleTeasers: Record<string, string> = {
  "waterfall-channel-flow": "Houdini-authored meshes, vertex masks, and procedural COP2 textures for real-time water.",
  "ue5-procedural-terminal-shader": "Procedural CRT screen flicker shader in Unreal Engine 5.",
  "stormfront-volumetric-cloud-lightning": "Volumetric storm clouds and dynamic lightning system.",
  "houdini-destructibles-and-vfx-pipeline": "Optimizing Houdini destruction simulations for real-time engines.",
  "destructible-separate-mesh-tool": "Python tool isolating fracture seams and generating emitter cards.",
};

export function ArticlesDirectory({ posts }: { posts: BlogPostMeta[] }) {
  const { locale } = useLanguage();
  const isVi = locale === "vi";

  const displayedPosts = posts.filter(
    (post) => post.slug !== "ue5-material-library-portal"
  );

  const headingText = isVi ? "Nghiên cứu VFX" : "VFX Studies";

  return (
    <div className="min-h-screen bg-background pt-28 pb-20 text-foreground">
      <div className="mx-auto max-w-[960px] px-6 sm:px-8">
        <header className="mb-10 max-w-2xl">
          <h1 className="font-sans text-[26px] font-medium tracking-[-0.02em] text-foreground sm:text-[32px]">
            {headingText}
          </h1>
          <p className="mt-2 text-[14.5px] text-muted-foreground">
            {isVi
              ? "Ghi chú kỹ thuật về shader thời gian thực, mô phỏng phá hủy Houdini và công cụ pipeline Unreal."
              : "Notes on real-time shaders, Houdini destruction, and Unreal pipeline tools."}
          </p>
        </header>

        <section>
          <div className="grid gap-8 md:grid-cols-2">
            {displayedPosts.map((post, index) => {
              const isVfxStudy = post.tags.includes("VFX Study");
              const categoryLabel = isVfxStudy
                ? "VFX study"
                : post.tags.includes("Pipeline Tools")
                  ? "Pipeline tool"
                  : "Pipeline study";

              return (
                <article key={post.slug} className="group flex flex-col">
                  <Link href={`/blog/${post.slug}`} className="block">
                    {post.thumbnail && (
                      <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl transition-colors duration-200 group-hover:border-foreground/25">
                        <Image
                          src={post.thumbnail}
                          alt={post.title}
                          fill
                          priority={index === 0}
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 480px"
                        />
                      </div>
                    )}

                    <div className="pt-3.5">
                      <h2 className="font-sans text-[15.5px] font-medium tracking-[-0.01em] text-foreground decoration-foreground/35 underline-offset-4 group-hover:underline">
                        {post.title}
                      </h2>

                      {post.description && (
                        <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted-foreground">
                          {articleTeasers[post.slug] ?? post.description}
                        </p>
                      )}

                      <p className="mt-1.5 text-[12.5px] text-muted-foreground/80">
                        {categoryLabel}
                        {post.readTime ? ` · ${post.readTime}` : ""}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
