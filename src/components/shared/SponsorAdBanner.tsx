"use client";

import { useState } from "react";
import { Megaphone, ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { AD_SLOTS, type AdSlotId } from "@/data/adSlots";
import { isSafeUrl } from "@/lib/validation";
import { SponsorAdModal } from "@/components/shared/SponsorAdModal";

interface SponsorAdBannerProps {
    slotId: AdSlotId;
    variant?: "ribbon" | "compact";
    className?: string;
}

export function SponsorAdBanner({
    slotId,
    variant = "ribbon",
    className = "",
}: SponsorAdBannerProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const slot = AD_SLOTS[slotId];

    // Live Sponsored Placement (when status is flipped to "active" in src/data/adSlots.ts)
    if (slot.status === "active" && slot.sponsorUrl && isSafeUrl(slot.sponsorUrl)) {
        return (
            <a
                href={slot.sponsorUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className={`group relative block w-full overflow-hidden rounded-2xl border border-stone-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-900/80 hover:border-primary/50 hover:shadow-md transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
            >
                <div
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 ${
                        variant === "compact" ? "px-4 py-3" : "px-4 py-3.5 sm:px-5 sm:py-4"
                    }`}
                >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-100 dark:bg-zinc-800 text-muted-foreground border border-stone-200/80 dark:border-zinc-700/70">
                                Sponsored
                            </span>
                            <p className="font-heading font-bold text-sm sm:text-base text-foreground tracking-tight truncate">
                                {slot.sponsorName}
                            </p>
                            {slot.sponsorTagline && (
                                <p className="text-xs sm:text-sm text-muted-foreground leading-snug line-clamp-2 sm:line-clamp-1">
                                    {slot.sponsorTagline}
                                </p>
                            )}
                        </div>
                    </div>

                    <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shrink-0 shadow-sm group-hover:bg-primary/90 transition-colors duration-200 self-start sm:self-center">
                        <span>{slot.sponsorCta || "Learn More"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                </div>
            </a>
        );
    }

    // Editorial Blueprint Sponsor Slot ("Place your ad here")
    return (
        <>
            <button
                type="button"
                onClick={() => setModalOpen(true)}
                aria-label={`${slot.headline} — open sponsorship inquiry modal`}
                className={`group relative w-full text-left overflow-hidden rounded-2xl border border-dashed border-amber-500/40 dark:border-amber-500/35 bg-white/85 dark:bg-zinc-900/75 hover:border-amber-500/80 dark:hover:border-amber-400/70 hover:bg-amber-50/40 dark:hover:bg-amber-950/20 shadow-sm hover:shadow-md transition-[border-color,box-shadow,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
            >
                {/* Subtle Ambient Corner Sheen */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br from-amber-500/12 via-orange-500/5 to-transparent blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div
                    className={`relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 ${
                        variant === "compact" ? "px-4 py-3" : "px-4 py-3.5 sm:px-5 sm:py-4"
                    }`}
                >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5">
                            <Megaphone className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>

                        <div className="min-w-0 space-y-0.5">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500" />
                                </span>
                                {slot.badge}
                            </span>

                            <p className="font-heading font-bold text-sm sm:text-base text-foreground tracking-tight">
                                {slot.headline}
                            </p>

                            <p className="text-xs sm:text-sm text-muted-foreground leading-snug line-clamp-2 sm:line-clamp-1">
                                {slot.subline}
                            </p>
                        </div>
                    </div>

                    <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-amber-500 text-white dark:text-zinc-950 text-xs font-semibold shrink-0 shadow-sm group-hover:bg-primary dark:group-hover:bg-amber-400 transition-colors duration-200 self-start sm:self-center">
                        <span>{slot.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                </div>
            </button>

            <SponsorAdModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                defaultPlacement={slot.defaultPlacement}
            />
        </>
    );
}
