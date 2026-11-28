import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
    title: "Level Up: 3D Environment",
    description:
        "A personal R&D project exploring 3D environment creation in Blender, inspired by Crypto.com's 2025 slogan 'Level Up'.",
    alternates: {
        canonical: "/rnd/levelup",
    },
    openGraph: {
        title: "Level Up: 3D Environment | Henry Tran",
        description:
            "A personal R&D project exploring 3D environment creation in Blender, inspired by Crypto.com's 2025 slogan 'Level Up'.",
        url: "/rnd/levelup",
        images: ["/images/levelup.webp"],
    },
};

export default function LevelUpPage() {
    return (
        <div className="min-h-screen bg-background text-foreground pt-24 pb-16">
            <div className="mx-auto max-w-[960px] px-6 sm:px-8">
                {/* Back link */}
                <Link
                    href="/portfolio#rnd"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Experiments
                </Link>

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary" className="bg-blue-600/10 text-blue-800 hover:bg-blue-600/20">
                            3D Environment
                        </Badge>
                        <Badge variant="secondary" className="bg-card border border-border text-muted-foreground">
                            Personal R&D
                        </Badge>
                    </div>
                    <h1 className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px] mb-4">
                        Level <span className="text-blue-700">Up</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Researching and building high-fidelity 3D environments in Blender, inspired by Crypto.com.
                    </p>
                </div>

                {/* Hero Image */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-[#161514] mb-10 border border-border shadow-lg"
                    style={{ paddingTop: "56.25%" }}>
                    <Image
                        src="/images/LevelUp.webp"
                        alt="Level Up Environment Thumbnail"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="grid gap-10 lg:grid-cols-3">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-10">
                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-4">Project Overview</h2>
                            <p className="text-muted-foreground leading-relaxed text-base">
                                &quot;Level Up&quot; is a personal research and development project focused on pushing the boundaries of 3D environment creation using Blender. This project serves as a technical playground to refine my skills in world-building, texturing, lighting, and creating grand cinematic compositions.
                            </p>
                        </section>

                        <Separator className="bg-border" />

                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-6">Inspiration & Concept</h2>

                            <div className="space-y-8">
                                <div className="relative pl-6 border-l-2 border-blue-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <span className="text-xs font-mono text-blue-700">01</span>
                                        Inspired by Crypto.com
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        The core aesthetic and thematic inspiration comes from Crypto.com&apos;s brand identity. Specifically, the project is built around their 2025 slogan: <strong>&quot;Level Up&quot;</strong>. By taking this concept, I aimed to visualize what &quot;Leveling Up&quot; looks like translated into an epic, large-scale 3D cinematic environment.
                                    </p>
                                </div>
                            </div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-quiet mb-4">
                                Tech Stack
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {["Blender", "After Effects"].map((tech) => (
                                    <Badge key={tech} variant="outline" className="border-border bg-background text-muted-foreground">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-sm">
                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Role</p>
                                <p className="text-sm font-medium text-foreground mt-1">3D Environment Artist</p>
                            </div>

                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Type</p>
                                <p className="text-sm font-medium text-foreground mt-1">Personal R&D</p>
                            </div>

                            <div className="pt-4 mt-2 border-t border-border">
                                <a
                                    href="https://www.behance.net/gallery/234998189/Case-Study-Level-Up-Cryptocom"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                                >
                                    View Case Study
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
