import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Video, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
    title: "Food Court Bitexco TVC: Commercial Production",
    description:
        "An indie TVC production for Utop (FPT Software) featuring concept development, directing, filming, editing, and VFX.",
    alternates: {
        canonical: "/rnd/utop-bitexco",
    },
    openGraph: {
        title: "Food Court Bitexco TVC: Commercial Production | Henry Tran",
        description:
            "An indie TVC production for Utop (FPT Software) featuring concept development, directing, filming, editing, and VFX.",
        url: "/rnd/utop-bitexco",
        images: ["/images/utop.webp"],
    },
};

export default function UtopBitexcoPage() {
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
                            Commercial Production
                        </Badge>
                        <Badge variant="secondary" className="bg-card border border-border text-muted-foreground">
                            TVC
                        </Badge>
                    </div>
                    <h1 className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px] mb-4">
                        Food Court <span className="text-rose-700">Bitexco</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        An indie TVC produced for the Utop app (an FPT Software subsidiary), filmed on location at Bitexco.
                    </p>
                </div>

                {/* Video Embed */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-[#161514] mb-10 border border-border shadow-lg"
                    style={{ paddingTop: "56.25%" }}>
                    <iframe
                        src="https://www.youtube.com/embed/X9680qlPMCk?si=KfPxr5sriTc2nIla"
                        title="Food Court Bitexco TVC"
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
                                I was tasked with producing an indie TV commercial for Utop, a technology app heavily focused on food
                                court ordering, developed by FPT Software. The project required an agile, end-to-end production approach.
                                Taking ownership from the initial brief, I conceptualized the core advertisement idea and translated it
                                into a compelling visual narrative.
                            </p>
                        </section>

                        <Separator className="bg-border" />

                        <section>
                            <h2 className="font-sans text-[20px] font-medium tracking-[-0.02em] text-foreground mb-6">Workflow & Execution</h2>

                            <div className="space-y-8">
                                <div className="relative pl-6 border-l-2 border-rose-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <Target className="h-4 w-4 text-rose-700" />
                                        Conceptualization & Directing
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Developed the script and visual treatment to highlight the convenience of the Utop app in a busy
                                        environment like the Bitexco Food Court. Directed the talent and managed the on-location shoot
                                        to ensure the energetic and modern vibe of the brand was captured.
                                    </p>
                                </div>

                                <div className="relative pl-6 border-l-2 border-rose-600/30">
                                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <Video className="h-4 w-4 text-rose-700" />
                                        Filming, Editing & VFX
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Operated the camera on-site and handled post-production. The edit required pacey cuts, seamless
                                        color grading, and integrated VFX/motion graphics to overlay the app UI organically into the
                                        live-action footage, creating a cohesive and persuasive final commercial.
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
                                {["Filming", "Premiere Pro", "After Effects", "VFX"].map((tech) => (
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
                                <p className="text-sm font-medium text-foreground mt-1">Director, Videographer, Editor, VFX</p>
                            </div>

                            <div>
                                <p className="text-xs text-quiet uppercase tracking-widest">Type</p>
                                <p className="text-sm font-medium text-foreground mt-1">Commercial / Indie TVC</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
