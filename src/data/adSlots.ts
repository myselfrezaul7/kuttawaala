export type AdPlacementOption =
    | "Homepage Banner"
    | "Vet Directory Spotlight"
    | "Community Campaign"
    | "Custom Partnership";

export const AD_PLACEMENT_OPTIONS: AdPlacementOption[] = [
    "Homepage Banner",
    "Vet Directory Spotlight",
    "Community Campaign",
    "Custom Partnership",
];

export const AD_CONTACT = {
    email: "kuttawaala@gmail.com",
    facebookPageUrl: "https://www.facebook.com/kuttawaalaa/",
    buildMailtoHref(defaultPlacement: AdPlacementOption = "Homepage Banner"): string {
        const subject = `Ad / Sponsorship Inquiry — Kuttawaala (${defaultPlacement})`;
        const body = [
            "Hi Kuttawaala Team,",
            "",
            "I would like to place an ad / sponsor Kuttawaala:",
            `- Brand / Clinic Name: `,
            `- Preferred Placement: ${defaultPlacement}`,
            `- Target Dates / Duration: `,
            `- Phone / WhatsApp: `,
            "",
            "Details:",
        ].join("\n");
        return `mailto:kuttawaala@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    },
};

export type AdSlotId = "home-featured" | "find-vet";

export interface AdSlotConfig {
    id: AdSlotId;
    status: "available" | "active";
    defaultPlacement: AdPlacementOption;
    badge: string;
    headline: string;
    subline: string;
    ctaLabel: string;
    // Populated when status === "active"
    sponsorName?: string;
    sponsorTagline?: string;
    sponsorUrl?: string;
    sponsorCta?: string;
}

export const AD_SLOTS: Record<AdSlotId, AdSlotConfig> = {
    "home-featured": {
        id: "home-featured",
        status: "available",
        defaultPlacement: "Homepage Banner",
        badge: "AD SPOT • OPEN",
        headline: "Place your ad here",
        subline: "Reach 80K+ Facebook followers & 17K+ active group members across Bangladesh.",
        ctaLabel: "Book This Spot",
    },
    "find-vet": {
        id: "find-vet",
        status: "available",
        defaultPlacement: "Vet Directory Spotlight",
        badge: "SPONSOR SLOT • OPEN",
        headline: "Place your ad here — Spotlight your vet clinic or pet brand",
        subline: "Feature your clinic, pet pharmacy, or food brand where pet owners search for care across 64 districts.",
        ctaLabel: "Promote Here",
    },
};
