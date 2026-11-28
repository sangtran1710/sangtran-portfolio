import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Video, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
    title: "Smart Menu TVC: App Promo",
    description:
        "An app promo TVC for Utop (FPT Software) highlighting the Smart Menu feature.",
    alternates: {
        canonical: "/rnd/smart-menu",
    },
    openGraph: {
        title: "Smart Menu TVC: App Promo | Henry Tran",
        description:
            "An app promo TVC for Utop (FPT Software) highlighting the Smart Menu feature.",
        url: "/rnd/smart-menu",
        images: ["/images/utop.webp"],
    },
};

export default function SmartMenuPage() {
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
                        <Badge variant="secondary" className="bg-rose-600/10 text-rose-800 hover:bg-rose-600/20">
                            <Video className="h-3 w-3 mr-1" />
                            App Promo
                        </Badge>
                        <Badge variant="secondary" className="bg-card border border-border text-muted-foreground">
                            TVC
                        </Badge>
                    </div>
                    <h1 className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px] mb-4">
                        Smart <span className="text-rose-700">Menu</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        A promotional TVC for the Utop app (an FPT Software subsidiary), focusing on the convenience of the Smart Menu feature.
                    </p>
                </div>

                {/* Video Embed */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-[#161514] mb-10 border border-border shadow-lg"
                    style={{ paddingTop: "56.25%" }}>
                    <iframe
                        src="https://www.youtube.com/embed/FHKK2hgJiVU?si=dI06u8xpU2HQNpar"
                        title="Smart Menu TVC"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="absolute top-0 left-0 w-full h-full"
                    ></iframe>
                </div>

                <div className="grid gap-10 lg:grid-cols-3">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-10">
                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-4">Project Overview</h2>
                            <p className="text-muted-foreground leading-relaxed text-base">
                                Following the success of previous campaigns, I continued my collaboration with Utop to produce a promotional TVC specifically targeting their &quot;Smart Menu&quot; feature. The goal was to communicate the speed, ease of use, and convenience of ordering ahead to skip the line.
                            </p>
                        </section>

                        <Separator className="bg-border" />

                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-6">Workflow & Execution</h2>

                            <div className="space-y-8">
                                <div className="relative pl-6 border-l-2 border-rose-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <Target className="h-4 w-4 text-rose-700" />
                                        Concept & Production
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Designed the visual flow of the commercial to effectively highlight the UI of the Utop app while telling a relatable story of a busy customer saving time. Managed the shoot to capture vibrant, engaging lifestyle footage.
                                    </p>
                                </div>

                                <div className="relative pl-6 border-l-2 border-rose-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <Video className="h-4 w-4 text-rose-700" />
                                        Post-Production & Motion Graphics
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Executed the video editing with a focus on upbeat pacing. Integrated custom motion graphics using After Effects to animate the app interface elements, ensuring the product features were clearly demonstrated within the live-action context.
                                    </p>
                                </div>
                            </div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-quiet mb-4">
                                Tech Stack & Roles
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {["Filming", "Premiere Pro", "After Effects", "Motion Graphics"].map((tech) => (
                                    <Badge key={tech} variant="outline" className="border-border bg-background text-muted-foreground">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-sm">
                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Client</p>
                                <p className="text-sm font-medium text-foreground mt-1">Utop (FPT Software)</p>
                            </div>

                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Role</p>
                                <p className="text-sm font-medium text-foreground mt-1">Director, Editor, Motion Designer</p>
                            </div>

                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Type</p>
                                <p className="text-sm font-medium text-foreground mt-1">App Promo TVC</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
