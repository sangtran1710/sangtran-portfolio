import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
    title: "HistoryBlends: AI Filmmaking",
    description:
        "Production pipeline and generative workflow breakdown for HistoryBlends, combining Sora, Veo-2, ChatGPT, and Midjourney for historical cinematic sequences.",
    alternates: {
        canonical: "/rnd/historyblends",
    },
    openGraph: {
        title: "HistoryBlends: AI Filmmaking | Henry Tran",
        description:
            "Production pipeline and generative workflow breakdown for HistoryBlends, combining Sora, Veo-2, ChatGPT, and Midjourney for historical cinematic sequences.",
        url: "/rnd/historyblends",
        images: ["/images/HistoryBlends.webp"],
    },
};

export default function HistoryBlendsPage() {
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
                        <Badge variant="secondary" className="bg-teal-600/10 text-teal-800 hover:bg-teal-600/20">
                            AI Content Creation
                        </Badge>
                        <Badge variant="secondary" className="bg-card border border-border text-muted-foreground">
                            Generative Filmmaking
                        </Badge>
                    </div>
                    <h1 className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px] mb-4">
                        History<span className="text-teal-700">Blends</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Directing and producing historical narratives exclusively using
                        generative AI tools and prompt engineering.
                    </p>
                </div>

                {/* Hero Image / Video */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-[#161514] mb-10 border border-border shadow-lg"
                    style={{ paddingTop: "56.25%" }}>
                    <iframe
                        src="https://www.youtube.com/embed/2xLceh37Gsk?start=259"
                        title="HistoryBlends Showcase"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                    />
                </div>

                <div className="grid gap-10 lg:grid-cols-3">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-10">
                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-4">Project Overview</h2>
                            <p className="text-muted-foreground leading-relaxed text-base">
                                HistoryBlends is an experimental storytelling project exploring end-to-end historical sequence production with Sora, Veo-2, and Midjourney. The goal was to establish a repeatable generative pipeline combining cinematic composition, shot pacing, and voiceover synchronization.
                            </p>
                            <p className="text-muted-foreground leading-relaxed text-base mt-4">
                                Producing consistent historical footage required structured prompt architecture to mitigate temporal artifacts, maintain visual continuity across shots, and match scene tone with voiceover pacing.
                            </p>
                        </section>

                        <Separator className="bg-border" />

                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-6">Workflow & Pipeline</h2>

                            <div className="space-y-8">
                                <div className="relative pl-6 border-l-2 border-teal-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <span className="text-xs font-mono text-teal-700">01</span>
                                        Script Analysis & Shot Breakdown
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Breaking down historical facts and narratives into vivid, shot-by-shot visual descriptions. I use advanced prompting to analyze the pacing and extract physical characteristics of the subjects, environments, and required camera movements for each scene.
                                    </p>
                                </div>

                                <div className="relative pl-6 border-l-2 border-teal-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <span className="text-xs font-mono text-teal-700">02</span>
                                        Concept Direction & Style Bible
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Utilizing Midjourney to establish the visual language, character designs, and initial mood boards. Creating a consistent style guide ensures that the subsequent motion generation remains cohesive.
                                    </p>
                                </div>

                                <div className="relative pl-6 border-l-2 border-teal-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <span className="text-xs font-mono text-teal-700">03</span>
                                        Generative Motion (Sora & Veo-2)
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Translating still concepts into cinematic motion. This step involves highly specific prompt engineering to control camera angles (e.g., &quot;tracking shot&quot;, &quot;rack focus&quot;), lighting, and character actions, minimizing hallucinatory glitches while retaining historical authenticity.
                                    </p>
                                </div>

                                <div className="relative pl-6 border-l-2 border-teal-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <span className="text-xs font-mono text-teal-700">04</span>
                                        Editorial & Audio Synchronization
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Piecing together the generated clips and syncing them meticulously with the voiceover and sound effects. The visuals must breathe with the script to maintain an attractive flow and prevent viewer fatigue.
                                    </p>
                                </div>
                            </div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-quiet mb-4">
                                AI Tech Stack
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {["Sora", "Veo-2", "ChatGPT", "Midjourney", "Prompt Engineering"].map((tech) => (
                                    <Badge key={tech} variant="outline" className="border-border bg-background text-muted-foreground">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-sm">
                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Role</p>
                                <p className="text-sm font-medium text-foreground mt-1">Creator / AI Director</p>
                            </div>

                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Platform</p>
                                <p className="text-sm font-medium text-foreground mt-1">YouTube</p>
                            </div>

                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Status</p>
                                <p className="text-sm font-medium text-teal-700 mt-1">Ongoing R&D</p>
                            </div>

                            <div className="pt-4 mt-2 border-t border-border">
                                <a
                                    href="https://www.youtube.com/@HistoryBlends"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                                >
                                    Visit Channel
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
