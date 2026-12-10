"use client";

import { Hero } from "@/components/home/Hero";
import { FeaturedDogs } from "@/components/home/FeaturedDogs";
import { PromoPetBhai } from "@/components/home/PromoPetBhai";
import { SuccessStories } from "@/components/home/SuccessStories";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Sparkles, Heart, Users, Stethoscope, ArrowRight, ArrowUpRight, ShieldAlert, Home as HomeIcon, Cat, Facebook, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { SponsorAdBanner } from "@/components/shared/SponsorAdBanner";

export default function Home() {

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Hero />

            {/* Creative Sponsor Slot */}
            <section aria-label="Sponsor placement" className="py-4 md:py-6 bg-background cv-auto">
                <div className="container mx-auto px-4 max-w-5xl">
                    <SponsorAdBanner slotId="home-featured" variant="ribbon" />
                </div>
            </section>

            {/* Featured Dogs Section */}
            <section className="py-12 md:py-20 bg-secondary/20 dark:bg-stone-900/20 cv-auto">
                <FeaturedDogs />
            </section>

            {/* PetBhai Integration Promo */}
            <PromoPetBhai />

            {/* Success Stories Ticker */}
            <SuccessStories />

            {/* Transformations Section */}
            <section className="py-12 md:py-24 relative overflow-hidden cv-auto">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10 md:mb-16">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold text-xs uppercase tracking-wider mb-5">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Real Life Miracles</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 font-heading tracking-tight">
                            Incredible <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-500">Transformations</span>
                        </h2>
                        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            See the difference love, medical care, and a warm home can make. Drag the slider to see how rescue transforms lives.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
                            <div className="order-2 md:order-1 space-y-6">
                                <motion.div 
                                    initial={{ opacity: 0, x: -16 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.45 }}
                                    viewport={{ once: true }}
                                    className="space-y-3"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                                            <ShieldAlert className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-foreground">The Rescue</h3>
                                            <p className="text-sm text-muted-foreground">Found abandoned and malnourished on the street.</p>
                                        </div>
                                    </div>
                                    <motion.div 
                                        initial={{ height: 0 }}
                                        whileInView={{ height: 36 }}
                                        transition={{ duration: 0.4, delay: 0.2 }}
                                        viewport={{ once: true }}
                                        className="w-px bg-border ml-5"
                                    />
                                    <motion.div 
                                        initial={{ opacity: 0, y: 8 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.45, delay: 0.35 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                            <HomeIcon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-foreground">The Recovery</h3>
                                            <p className="text-sm text-muted-foreground">Thriving, healthy, and happy in a permanent home.</p>
                                        </div>
                                    </motion.div>
                                </motion.div>
                                <motion.div 
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45, delay: 0.5 }}
                                    viewport={{ once: true }}
                                    className="bg-stone-50 dark:bg-zinc-900/60 p-6 rounded-2xl border border-stone-200/80 dark:border-zinc-800/80 shadow-sm relative overflow-hidden"
                                >
                                    <p className="italic text-muted-foreground text-sm sm:text-base leading-relaxed relative z-10">&ldquo;We found Shonai weak, shivering, and malnourished near our street. With guidance from the Kuttawaala community and a local vet, she recovered completely. She&apos;s now the heart of our home!&rdquo;</p>
                                    <p className="font-semibold text-sm mt-3 text-foreground relative z-10">— Rupa, Adopter (রুপা)</p>
                                </motion.div>
                            </div>

                            <motion.div 
                                initial={{ opacity: 0, scale: 0.98 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                viewport={{ once: true }}
                                className="order-1 md:order-2 h-[300px] md:h-[460px] rounded-3xl overflow-hidden shadow-lg border border-stone-200/80 dark:border-zinc-800"
                            >
                                <BeforeAfterSlider
                                    beforeImage="/images/transformation-before.jpg"
                                    afterImage="/images/transformation-after.jpg"
                                    beforeLabel="Rescued"
                                    afterLabel="Adopted"
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visit Catwaala Section */}
            <section className="py-4 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    {/* Companion Chip */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="flex justify-center -mt-2 mb-4"
                    >
                        <a href="https://catwaala.com" target="_blank" rel="noopener noreferrer"
                           className="group flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-stone-200/80 dark:border-zinc-800/80 hover:border-teal-500/40 dark:hover:border-teal-500/40 transition-all shadow-sm hover:shadow-md">
                            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                                <Cat className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0 pr-2">
                                <span className="block text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Also love cats?</span>
                                <span className="text-sm font-semibold text-foreground group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors flex items-center gap-1.5">
                                    Visit Catwaala 
                                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-teal-500 group-hover:translate-x-0.5 transition-all duration-200" />
                                </span>
                            </div>
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-12 md:py-24 relative overflow-hidden cv-auto">
                <div className="container mx-auto px-4 relative z-10 text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold uppercase tracking-wider mb-5">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Our Impact</span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 text-foreground font-heading tracking-tight">
                            Our Mission
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 md:mb-14 leading-relaxed max-w-2xl mx-auto">
                            We are dedicated to supporting dog rescuers, fosters, and adopters across Bangladesh through verified community networks, vet connections, and resources.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={{
                            hidden: {},
                            show: { transition: { staggerChildren: 0.07 } }
                        }}
                        className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-6 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
                    >
                        {[
                            { icon: Facebook, count: "80K+", label: "Facebook Followers", color: "text-[#1877F2]", bg: "bg-[#1877F2]/10 border-[#1877F2]/20" },
                            { icon: Users, count: "17K+", label: "Group Members", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
                            { icon: Stethoscope, count: "64", label: "Districts Covered", color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/20" },
                            { icon: Heart, count: "100%", label: "Free Support", color: "text-rose-500", bg: "bg-rose-500/10 border-rose-500/20" }
                        ].map((stat, index) => (
                            <motion.div 
                                key={index} 
                                variants={{
                                    hidden: { opacity: 0, y: 18 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
                                }}
                                className="min-w-[75%] sm:min-w-0 snap-center flex-shrink-0 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-8 hover:-translate-y-1 transition-[border-color,box-shadow] duration-200 border border-stone-200/80 dark:border-zinc-800/80 shadow-sm hover:shadow-md"
                            >
                                <div className={`w-12 h-12 rounded-2xl border ${stat.bg} flex items-center justify-center mx-auto mb-4`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <span className="block text-3xl md:text-4xl font-bold text-foreground mb-1.5 tracking-tight">{stat.count}</span>
                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 md:py-20 relative overflow-hidden cv-auto">
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto border border-stone-200/80 dark:border-zinc-800/80 shadow-sm"
                    >
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 rounded-full border border-primary/20 text-primary text-xs font-semibold mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-60"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Supporting dog rescuers and adopters across Bangladesh
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-800 dark:text-stone-100 mb-4 font-heading tracking-tight">
                            Ready to Make a Difference?
                        </h2>
                        <p className="text-base sm:text-lg text-muted-foreground dark:text-stone-400 mb-8 max-w-xl mx-auto leading-relaxed">
                            Join our community of dog lovers and help us create a safer, kinder world for street dogs in Bangladesh.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center">
                            <Link href="/adopt" className="w-full sm:w-auto">
                                <Button size="xl" className="group px-5 w-full sm:w-auto rounded-full gap-3 justify-between sm:justify-center">
                                    <span className="inline-flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                            <Heart className="w-3.5 h-3.5 fill-current" />
                                        </span>
                                        <span>Adopt a Dog</span>
                                    </span>
                                    <span className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </span>
                                </Button>
                            </Link>
                            <Link href="/volunteer" className="w-full sm:w-auto">
                                <Button size="xl" variant="outline" className="group px-5 w-full sm:w-auto rounded-full gap-3 justify-between sm:justify-center">
                                    <span className="inline-flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-full bg-amber-500/12 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                                            <HeartHandshake className="w-3.5 h-3.5" />
                                        </span>
                                        <span>Become a Volunteer</span>
                                    </span>
                                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
