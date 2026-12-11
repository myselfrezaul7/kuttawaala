import { cache } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { dogs } from "@/data/dogs";
import { DogService } from "@/services/DogService";
import { Button } from "@/components/ui/button";
import { MapPin, Info, CheckCircle, ArrowLeft, ShoppingBag, Heart, Facebook, ExternalLink } from "lucide-react";
import { AdoptionForm } from "@/components/adopt/AdoptionForm";
import { SponsorshipModal } from "@/components/adopt/SponsorshipModal";
import { DogDetailActions } from "@/components/adopt/DogDetailActions";
import { DogDetailImage } from "@/components/adopt/DogDetailImage";

const FACEBOOK_GROUP_URL = "https://www.facebook.com/groups/721498465956239/";
const FACEBOOK_PAGE_URL = "https://www.facebook.com/kuttawaalaa/";

type Props = {
    params: Promise<{ id: string }>;
};

// Cache static paths for 24h; newly created Firestore dog IDs render on demand via ISR
export const revalidate = 86400;

export function generateStaticParams() {
    return dogs.map((dog) => ({ id: dog.id }));
}

const getDog = cache(async (id: string) => {
    return (await DogService.getById(id)) || dogs.find((c) => c.id === id) || null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const dog = await getDog(id);

    if (!dog) {
        return {
            title: "Dog Not Found",
            description: "The dog you are looking for is no longer available or does not exist.",
        };
    }

    const isAdopted = dog.tag === 'Adopted' || dog.status === 'Adopted';
    const baseUrl = "https://www.kuttawaala.com";
    const imageUrl = dog.imageUrl?.startsWith("http")
        ? dog.imageUrl
        : `${baseUrl}${dog.imageUrl?.startsWith("/") ? "" : "/"}${dog.imageUrl || "assets/hero-dog.jpg"}`;
    const pageUrl = `${baseUrl}/adopt/${dog.id}`;
    const title = isAdopted 
        ? `${dog.name} (Adopted) - ${dog.breed} in ${dog.location}`
        : `Adopt ${dog.name} - ${dog.breed} in ${dog.location}`;
    const description =
        dog.description ||
        `Meet ${dog.name}, a friendly ${dog.breed} in ${dog.location}, Bangladesh. Adopt don't shop!`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url: pageUrl,
            siteName: "Kuttawaala",
            type: "website",
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: dog.name,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [imageUrl],
            creator: "@kuttawaala",
        },
    };
}

export default async function DogDetailPage({ params }: Props) {
    const { id } = await params;
    const dog = await getDog(id);

    if (!dog) {
        return notFound();
    }

    const isAdopted = dog.tag === 'Adopted' || dog.status === 'Adopted';
    const isVaccinated = Boolean(dog.vaccinated || (dog as any).attributes?.vaccinated);
    const isNeutered = Boolean(dog.neutered || (dog as any).attributes?.neutered);
    const isGoodWithKids = Boolean(dog.goodWithKids || (dog as any).attributes?.goodWithKids);

    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950 pb-24">
            {/* Back Button */}
            <div className="container mx-auto px-4 py-8">
                <Link href="/adopt">
                    <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
                        <ArrowLeft className="w-4 h-4" /> Back to Dogs
                    </Button>
                </Link>
            </div>

            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden border border-border dark:border-zinc-800 shadow-xl shadow-secondary/50 dark:shadow-none">
                        <DogDetailImage imageUrl={dog.imageUrl} alt={dog.name} />
                        <DogDetailActions dog={dog} />
                    </div>
                </div>

                {/* Details */}
                <div className="space-y-8">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground dark:text-stone-100">{dog.name}</h1>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
                                isAdopted 
                                    ? 'bg-emerald-600 text-white shadow-sm'
                                    : dog.tag === 'Urgent' 
                                        ? 'bg-amber-500 text-white' 
                                        : dog.tag === 'New' 
                                            ? 'bg-indigo-500 text-white' 
                                            : 'bg-green-100 text-green-700 dark:bg-zinc-800 dark:text-green-400'
                                }`}>
                                {isAdopted ? 'Adopted 🎉' : (dog.tag || 'Available')}
                            </span>
                        </div>
                        <p className="text-xl text-primary font-medium flex items-center gap-2">
                            <MapPin className="w-5 h-5" /> {dog.location}
                        </p>
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                        <div className="p-3 sm:p-4 rounded-2xl bg-secondary/30 dark:bg-zinc-900 border border-border dark:border-zinc-800 text-center">
                            <span className="block text-[11px] sm:text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Breed</span>
                            <span className="font-bold text-xs sm:text-base text-foreground dark:text-white line-clamp-1">{dog.breed}</span>
                        </div>
                        <div className="p-3 sm:p-4 rounded-2xl bg-secondary/30 dark:bg-zinc-900 border border-border dark:border-zinc-800 text-center">
                            <span className="block text-[11px] sm:text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Age</span>
                            <span className="font-bold text-xs sm:text-base text-foreground dark:text-white line-clamp-1">{dog.age}</span>
                        </div>
                        <div className="p-3 sm:p-4 rounded-2xl bg-secondary/30 dark:bg-zinc-900 border border-border dark:border-zinc-800 text-center">
                            <span className="block text-[11px] sm:text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Gender</span>
                            <span className="font-bold text-xs sm:text-base text-foreground dark:text-white line-clamp-1">{dog.gender}</span>
                        </div>
                    </div>

                    {/* Story / Description */}
                    <div className="space-y-3">
                        <h2 className="text-xl font-bold font-heading text-foreground dark:text-white flex items-center gap-2">
                            <Info className="w-5 h-5 text-primary" /> My Story
                        </h2>
                        <p className="text-muted-foreground leading-relaxed text-base">
                            {dog.description || "A very sweet and loving dog looking for their forever family in Bangladesh."}
                        </p>
                    </div>

                    {/* Health & Habits */}
                    <div className="space-y-3">
                        <h2 className="text-xl font-bold font-heading text-foreground dark:text-white flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-500" /> Health &amp; Habits
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {isVaccinated && (
                                <span className="px-4 py-2 bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium flex items-center gap-2">✓ Vaccinated</span>
                            )}
                            {isNeutered && (
                                <span className="px-4 py-2 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 rounded-lg text-sm font-medium flex items-center gap-2">✓ Neutered/Spayed</span>
                            )}
                            {isGoodWithKids ? (
                                <span className="px-4 py-2 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 rounded-lg text-sm font-medium flex items-center gap-2">✓ Great with Kids</span>
                            ) : (
                                <span className="px-4 py-2 bg-secondary/50 dark:bg-primary/20 text-primary dark:text-primary rounded-lg text-sm font-medium flex items-center gap-2">Best in quiet home</span>
                            )}
                        </div>
                    </div>

                    <div className="pt-6 border-t border-border dark:border-zinc-800 space-y-6">
                        {/* PetBhai Contextual Upsell */}
                        <div className="bg-gradient-to-r from-purple-50 to-fuchsia-50 dark:from-purple-900/20 dark:to-fuchsia-900/20 border border-purple-100 dark:border-purple-800/50 p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="text-base sm:text-lg font-bold mb-1 text-purple-900 dark:text-purple-300 flex items-center gap-2">
                                    <ShoppingBag className="w-5 h-5 shrink-0" /> Dog Supplies &amp; Essentials
                                </h3>
                                <p className="text-purple-700/80 dark:text-purple-300/80 text-xs sm:text-sm">
                                    Grab puppy starter kits, food, tick shampoo, and toys at PetBhai!
                                </p>
                            </div>
                            <a
                                href="https://www.petbhai.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto text-center shrink-0 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
                            >
                                Shop PetBhai
                            </a>
                        </div>

                        {/* Adopted Status Banner OR Active Adoption Form */}
                        {isAdopted ? (
                            <div className="bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 p-6 sm:p-8 rounded-3xl text-center space-y-4">
                                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto">
                                    <Heart className="w-6 h-6 fill-current" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold font-heading text-emerald-900 dark:text-emerald-200 mb-2">
                                        {dog.name} Has Found a Loving Forever Family! 🎉
                                    </h3>
                                    <p className="text-sm sm:text-base text-emerald-800/80 dark:text-emerald-300/80 max-w-xl mx-auto leading-relaxed">
                                        This sweet rescue dog has happily been adopted. Looking to adopt another rescue dog, or have a rescued puppy you need to rehome? Connect directly with rescuers across Bangladesh in our active Facebook community!
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                                    <a
                                        href={FACEBOOK_GROUP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto"
                                    >
                                        <Button className="w-full sm:w-auto bg-[#1877F2] hover:bg-[#1877F2]/90 text-white rounded-xl shadow-sm px-6 h-12 text-sm font-semibold gap-2">
                                            <Facebook className="w-4 h-4 fill-current" />
                                            <span>Join Facebook Group to Adopt</span>
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </Button>
                                    </a>
                                    <a
                                        href={FACEBOOK_PAGE_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto"
                                    >
                                        <Button variant="outline" className="w-full sm:w-auto border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/40 rounded-xl h-12 text-sm font-semibold gap-2">
                                            <span>Message Official Page</span>
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-zinc-900 dark:to-zinc-800 p-6 rounded-2xl">
                                    <h3 className="text-xl font-bold mb-2 font-heading text-stone-800 dark:text-white">Can&apos;t adopt right now?</h3>
                                    <p className="text-stone-500 dark:text-stone-400 mb-4 text-sm">
                                        You can still be a hero! Sponsor {dog.name}&apos;s meals or medical care.
                                    </p>
                                    <SponsorshipModal dogName={dog.name} />
                                </div>

                                <h3 className="text-2xl font-bold mb-6 font-heading text-foreground dark:text-white">Adopt {dog.name}</h3>
                                <AdoptionForm dogName={dog.name} dogId={dog.id} />
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
