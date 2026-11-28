"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle, Eye, ChevronDown } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedClientReviews } from "@/lib/portfolio-content";
import type { ClientReview } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function ClientEndorsementsSection() {
  const { locale, copy } = useLanguage();
  const reviews = getLocalizedClientReviews(locale);
  const proofTrigger = useRef<HTMLButtonElement | null>(null);
  const [selectedProof, setSelectedProof] = useState<ClientReview | null>(null);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const isVi = locale === "vi";

  if (!reviews.length) return null;

  const featuredReview = reviews[0];
  const secondaryReviews = reviews.slice(1);

  return (
    <section id="client-endorsements" className="mb-12">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <div>
          <h2 className="font-sans text-[19px] font-medium tracking-[-0.02em] text-foreground sm:text-[20px]">
            {copy.about.clientEndorsements}
          </h2>
          <p className="mt-1 text-[13.5px] text-muted-foreground">
            Verified Upwork feedback
          </p>
        </div>
        <span className="font-hand text-[17px] leading-none text-[#B8522A]">
          Upwork · 5.0 ★
        </span>
      </div>

      <article className="surface-card rounded-xl p-5 transition-colors duration-200 hover:border-border-hover sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-[12.5px]">
              <span className="font-medium text-foreground">{featuredReview.title}</span>
              <span className="text-quiet">·</span>
              <span className="text-foreground/85">{featuredReview.projectLabel || "Commercial Release"}</span>
              <span className="text-quiet">·</span>
              <span className="tabular-nums text-muted-foreground">{featuredReview.period}</span>
            </div>

            <div className="mt-3 flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="select-none font-serif text-[34px] leading-[0.8] text-[#B8522A]/80"
              >
                &ldquo;
              </span>
              <blockquote className="max-w-[65ch] text-[14px] leading-relaxed text-muted-foreground italic">
                {featuredReview.review}&rdquo;
              </blockquote>
            </div>
          </div>

          <div className="flex flex-shrink-0 items-center md:self-center">
            <button
              type="button"
              onClick={(event) => {
                proofTrigger.current = event.currentTarget;
                setSelectedProof(featuredReview);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-foreground/[0.1] bg-foreground/[0.04] px-3 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-hover hover:bg-foreground/[0.08]"
            >
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{copy.about.viewVerifiedReview}</span>
            </button>
          </div>
        </div>
      </article>

      {secondaryReviews.length > 0 && (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setShowAllReviews(!showAllReviews)}
            className="inline-flex min-h-10 items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>
              {showAllReviews
                ? isVi
                  ? "Thu gọn đánh giá khác ↑"
                  : "Hide additional client reviews ↑"
                : isVi
                  ? `Xem thêm ${secondaryReviews.length} đánh giá khác từ khách hàng →`
                  : `View ${secondaryReviews.length} additional client reviews →`}
            </span>
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showAllReviews && "rotate-180")} />
          </button>

          {showAllReviews && (
            <div className="mt-4 grid gap-4 md:grid-cols-2 animate-in fade-in duration-200">
              {secondaryReviews.map((rev) => (
                <article key={rev.title} className="surface-card rounded-xl p-5">
                  <div className="mb-2 flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-muted-foreground">Verified client feedback</span>
                    <span className="tabular-nums text-quiet">{rev.period}</span>
                  </div>
                  <h3 className="mb-2 text-[14.5px] font-medium text-foreground">{rev.title}</h3>
                  <p className="mb-3 text-[13px] leading-relaxed text-muted-foreground italic">
                    &ldquo;{rev.review}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      proofTrigger.current = event.currentTarget;
                      setSelectedProof(rev);
                    }}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground"
                  >
                    <Eye className="h-3 w-3" />
                    {copy.about.viewVerifiedReview}
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      <Dialog open={Boolean(selectedProof)} onOpenChange={(open) => { if (!open) setSelectedProof(null); }}>
        <DialogContent
          className="max-h-[90svh] max-w-2xl overflow-y-auto rounded-xl border-border"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            proofTrigger.current?.focus();
          }}
        >
          {selectedProof && (
            <>
              <DialogTitle className="pr-6 text-base font-medium text-foreground">{selectedProof.title}</DialogTitle>
              <DialogDescription>Upwork contract feedback proof</DialogDescription>
              <div className="relative aspect-[3/1] w-full bg-section">
                <Image
                  src={selectedProof.image}
                  alt={`Upwork review proof for ${selectedProof.title}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
              </div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-foreground" /> Verified client feedback on Upwork
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
