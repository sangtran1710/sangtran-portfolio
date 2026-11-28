import type { Metadata } from "next";
import { RND_PROJECTS } from "@/data/portfolio";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
    title: "Houdini / Redshift / Unreal Engine R&D",
    description:
        "Graduation project exploring a Houdini-to-Unreal Engine pipeline with Redshift rendering: procedural simulation, look development, and real-time integration.",
    alternates: {
        canonical: "/rnd/project-my",
    },
    openGraph: {
        title: "Houdini / Redshift / Unreal Engine R&D - Henry Tran",
        description:
            "Graduation project exploring a Houdini-to-Unreal Engine pipeline with Redshift rendering, procedural simulation, and real-time integration.",
        url: "/rnd/project-my",
        type: "article",
        images: [
            {
                url: "/video/project-my-poster.jpg",
                width: 1200,
                height: 630,
                alt: "Houdini, Redshift and Unreal Engine R&D graduation project",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Houdini / Redshift / Unreal Engine R&D - Henry Tran",
        description:
            "Graduation project exploring a Houdini-to-Unreal Engine pipeline with Redshift rendering.",
        images: ["/video/project-my-poster.jpg"],
    },
};

export default function ProjectMyPage() {
    const project = RND_PROJECTS.find((p) => p.slug === "project-my");

    if (!project) {
        notFound();
    }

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
                        <span className="text-xs font-semibold uppercase tracking-widest text-quiet">
                            {project.year}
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

                {/* Video Player */}
                <div className="mb-16">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border shadow-lg bg-[#161514]">
                        <video
                            src="/video/project-my.mp4"
                            poster="/video/project-my-poster.jpg"
                            controls
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Project Details */}
                <div className="prose prose-stone max-w-none pt-8 border-t border-border">
                    <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-5">About the project</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                        A 3D Animation sequence created as a final project for MAAC using Houdini, Maya, and Redshift.
                        This project focuses on advanced simulation, lighting, and rendering techniques to achieve cinematic visual quality.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-8 mt-12 bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm">
                        <div>
                            <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Role</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>3D Generalist</li>
                                <li>VFX & Simulation</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Core Tech Stack</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><strong className="text-foreground">Maya & Redshift:</strong> Lighting, Shading, and final Render</li>
                                <li><strong className="text-foreground">SideFX Houdini:</strong> Vellum, FX Simulations</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
