import type { Metadata } from "next";
import { RND_PROJECTS } from "@/data/portfolio";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
    title: "Shatter Earth Impact VFX",
    description:
        "Real-time impact VFX study built in Unreal Engine with Blender and Substance Designer: earth shatter, debris simulation, and stylized shader work.",
    alternates: {
        canonical: "/rnd/art-vfx",
    },
    openGraph: {
        title: "Shatter Earth Impact VFX - Henry Tran",
        description:
            "Real-time impact VFX study in Unreal Engine with Blender and Substance Designer: earth shatter, debris, and stylized shaders.",
        url: "/rnd/art-vfx",
        type: "article",
        images: [
            {
                url: "https://img.youtube.com/vi/FcIUXgQ4c3s/maxresdefault.jpg",
                width: 1280,
                height: 720,
                alt: "Shatter Earth Impact VFX real-time effect breakdown",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Shatter Earth Impact VFX - Henry Tran",
        description:
            "Real-time impact VFX study in Unreal Engine with Blender and Substance Designer.",
        images: ["https://img.youtube.com/vi/FcIUXgQ4c3s/maxresdefault.jpg"],
    },
};

export default function ArtVfxPage() {
    const project = RND_PROJECTS.find((p) => p.slug === "art-vfx");

    if (!project) {
        notFound();
    }

    // The youtube ID for the Art VFX video
    const youtubeId = "FcIUXgQ4c3s";

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/20">
            <div className="relative mx-auto max-w-[960px] px-6 py-24 sm:px-8 sm:py-32">
                <Link
                    href="/portfolio#rnd"
                    className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Experiments
                </Link>

                <header className="mb-12">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                            {project.category}
                        </span>
                    </div>
                    <h1 className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px] mb-4">
                        {project.title}
                    </h1>

                    <div className="flex flex-wrap gap-2 mt-4">
                        {project.tools.map((tool) => (
                            <span
                                key={tool}
                                className="text-xs font-medium text-muted-foreground border border-border rounded-md px-2.5 py-1 bg-card"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </header>

                {/* Video Embed */}
                <div className="mb-16">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border shadow-lg bg-[#161514]">
                        <iframe
                            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=0&rel=0`}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                        />
                    </div>
                </div>

                {/* Project Details */}
                <div className="prose prose-stone max-w-none pt-8 border-t border-border">
                    <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-5">About the project</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                        Real-time VFX made in Unreal Engine, with assets from Substance Designer and Blender. The 3D
                        model was modeled and animated in Blender, then brought into Unreal; the rest of the effect (materials,
                        lighting, and VFX presentation) was done in UE.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-8 mt-12 bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm">
                        <div>
                            <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Role</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>VFX Artist</li>
                                <li>3D model & anim (Blender)</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Core Tech Stack</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><strong className="text-foreground">Unreal Engine:</strong> Materials, VFX, real-time rendering</li>
                                <li><strong className="text-foreground">Blender:</strong> 3D model, animation</li>
                                <li><strong className="text-foreground">Substance Designer:</strong> Textures / procedural assets</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
