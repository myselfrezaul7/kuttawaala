"use client";

import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
    Megaphone,
    Mail,
    Copy,
    Check,
    Facebook,
    Send,
    Users,
    MapPin,
    Heart,
    CheckCircle2,
    ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { rateLimiter } from "@/lib/rate-limit";
import { AdInquirySchema, sanitizeInput } from "@/lib/validation";
import { submitToWeb3Forms } from "@/lib/web3forms";
import {
    AD_CONTACT,
    AD_PLACEMENT_OPTIONS,
    type AdPlacementOption,
} from "@/data/adSlots";

interface SponsorAdModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultPlacement?: AdPlacementOption;
}

export function SponsorAdModal({
    open,
    onOpenChange,
    defaultPlacement = "Homepage Banner",
}: SponsorAdModalProps) {
    const [placement, setPlacement] = useState<AdPlacementOption>(defaultPlacement);
    const [brandName, setBrandName] = useState("");
    const [contactName, setContactName] = useState("");
    const [contactInfo, setContactInfo] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);

    useEffect(() => {
        if (open) {
            setPlacement(defaultPlacement);
        }
    }, [open, defaultPlacement]);

    const handleResetForm = () => {
        setBrandName("");
        setContactName("");
        setContactInfo("");
        setMessage("");
        setIsSubmitted(false);
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(AD_CONTACT.email);
            setCopiedEmail(true);
            toast.success(`Copied ${AD_CONTACT.email}`);
            setTimeout(() => setCopiedEmail(false), 2000);
        } catch {
            toast.error("Could not copy email address");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const rateCheck = rateLimiter.check("ad_inquiry_client", 3, 10 * 60 * 1000);
        if (!rateCheck.success) {
            toast.error(
                "Too many inquiries sent recently. Please wait a few minutes or email us directly."
            );
            return;
        }

        const sanitized = {
            brand_name: sanitizeInput(brandName.trim()),
            contact_name: sanitizeInput(contactName.trim()),
            contact_info: sanitizeInput(contactInfo.trim()),
            placement,
            message: sanitizeInput(message.trim()),
        };

        const parsed = AdInquirySchema.safeParse(sanitized);
        if (!parsed.success) {
            const firstError = parsed.error.issues[0]?.message || "Please fill in the required fields.";
            toast.error(firstError);
            return;
        }

        setIsSubmitting(true);
        try {
            const result = await submitToWeb3Forms({
                form_name: "Sponsor / Ad Placement Inquiry",
                ...parsed.data,
            });

            if (result?.success) {
                setIsSubmitted(true);
                toast.success("Inquiry sent! Our team will reply shortly.");
            } else {
                toast.error(
                    "Instant form unavailable right now — please click Email Us or Facebook Inbox below."
                );
            }
        } catch {
            toast.error(
                "Could not send right now — please click Email Us or Facebook Inbox below."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border-stone-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-7">
                <DialogHeader className="space-y-2.5 text-left">
                    <div className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-semibold">
                        <Megaphone className="w-3.5 h-3.5" />
                        <span>Sponsor &amp; Advertising</span>
                    </div>
                    <DialogTitle className="text-2xl font-bold font-heading tracking-tight text-foreground">
                        Partner with Kuttawaala
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                        Showcase your pet food brand, veterinary clinic, or service to Bangladesh&apos;s active dog rescue and pet-parent community.
                    </DialogDescription>
                </DialogHeader>

                {/* Mini Reach Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-1">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200/70 dark:border-zinc-800">
                        <Facebook className="w-4 h-4 text-[#1877F2] fill-current shrink-0" />
                        <span className="text-[11px] sm:text-xs font-semibold text-foreground leading-tight">
                            80K+ FB Followers
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200/70 dark:border-zinc-800">
                        <Users className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-[11px] sm:text-xs font-semibold text-foreground leading-tight">
                            17K+ Group Members
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200/70 dark:border-zinc-800">
                        <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="text-[11px] sm:text-xs font-semibold text-foreground leading-tight">
                            64 Districts Directory
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200/70 dark:border-zinc-800">
                        <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                        <span className="text-[11px] sm:text-xs font-semibold text-foreground leading-tight">
                            Supports Care
                        </span>
                    </div>
                </div>

                {/* Quick Inquiry Form OR Success State */}
                {isSubmitted ? (
                    <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 text-center space-y-3">
                        <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold font-heading text-foreground">
                            Inquiry Received!
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                            Thank you for supporting Kuttawaala. We&apos;ll reach out via your provided contact details soon.
                        </p>
                        <div className="flex items-center justify-center gap-2.5 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="rounded-xl"
                                onClick={handleResetForm}
                            >
                                Send Another
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                className="rounded-xl"
                                onClick={() => onOpenChange(false)}
                            >
                                Done
                            </Button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Placement Selector */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Preferred Placement
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                                {AD_PLACEMENT_OPTIONS.map((option) => {
                                    const active = placement === option;
                                    return (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => setPlacement(option)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-150 ${
                                                active
                                                    ? "bg-amber-500/15 border-amber-500/50 text-amber-800 dark:text-amber-300"
                                                    : "bg-stone-50 dark:bg-zinc-900 border-stone-200/80 dark:border-zinc-800 text-muted-foreground hover:text-foreground hover:border-stone-300 dark:hover:border-zinc-700"
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label
                                    htmlFor="sponsor-brand"
                                    className="text-xs font-semibold text-foreground"
                                >
                                    Brand / Clinic Name *
                                </label>
                                <input
                                    id="sponsor-brand"
                                    type="text"
                                    required
                                    value={brandName}
                                    onChange={(e) => setBrandName(e.target.value)}
                                    placeholder="e.g. Dhaka Pet Care"
                                    className="w-full h-10 px-3.5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                />
                            </div>
                            <div className="space-y-1">
                                <label
                                    htmlFor="sponsor-name"
                                    className="text-xs font-semibold text-foreground"
                                >
                                    Your Name *
                                </label>
                                <input
                                    id="sponsor-name"
                                    type="text"
                                    required
                                    value={contactName}
                                    onChange={(e) => setContactName(e.target.value)}
                                    placeholder="Your name"
                                    className="w-full h-10 px-3.5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label
                                htmlFor="sponsor-contact"
                                className="text-xs font-semibold text-foreground"
                            >
                                Email or Phone / WhatsApp *
                            </label>
                            <input
                                id="sponsor-contact"
                                type="text"
                                required
                                value={contactInfo}
                                onChange={(e) => setContactInfo(e.target.value)}
                                placeholder="you@brand.com or 01XXX-XXXXXX"
                                className="w-full h-10 px-3.5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                            />
                        </div>

                        <div className="space-y-1">
                            <label
                                htmlFor="sponsor-message"
                                className="text-xs font-semibold text-foreground"
                            >
                                Campaign Goal / Note{" "}
                                <span className="text-muted-foreground font-normal">(optional)</span>
                            </label>
                            <textarea
                                id="sponsor-message"
                                rows={2}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Share preferred duration, offer details, or website link..."
                                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-11 rounded-full text-sm gap-2"
                        >
                            <Send className="w-4 h-4" />
                            <span>
                                {isSubmitting ? "Sending Inquiry..." : "Send Sponsorship Inquiry"}
                            </span>
                        </Button>
                    </form>
                )}

                {/* Direct Contact Divider & Action Row */}
                <div className="pt-2 space-y-3 border-t border-stone-200/70 dark:border-zinc-800">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-center">
                        Or reach us directly
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <a
                            href={AD_CONTACT.buildMailtoHref(placement)}
                            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900 hover:bg-stone-100 dark:hover:bg-zinc-800 text-xs font-semibold text-foreground transition-colors"
                        >
                            <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span>Email Us</span>
                        </a>
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900 hover:bg-stone-100 dark:hover:bg-zinc-800 text-xs font-semibold text-foreground transition-colors"
                        >
                            {copiedEmail ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                                <Copy className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                            )}
                            <span>{copiedEmail ? "Copied!" : "Copy Email"}</span>
                        </button>
                        <a
                            href={AD_CONTACT.facebookPageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-[#1877F2]/25 bg-[#1877F2]/10 hover:bg-[#1877F2]/15 text-xs font-semibold text-[#1877F2] transition-colors"
                        >
                            <Facebook className="w-3.5 h-3.5 fill-current shrink-0" />
                            <span>Facebook Inbox</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
