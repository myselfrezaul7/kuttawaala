"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Users, AlertCircle, Heart, HeartHandshake, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RemoteConfigService } from "@/services/RemoteConfigService";

export function Hero() {
    return (
        <section className="relative py-12 lg:py-32 flex items-center overflow-hidden bg-background">
            {/* Subtle premium gradient background instead of muddy blobs */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background opacity-70" />

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div 
                    className="space-y-8 text-center lg:text-left order-2 lg:order-1"
                    initial="hidden"
                    animate="visible"
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
                >
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } } }}>
                        {RemoteConfigService.isHeroAnnouncementEnabled ? (
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-sm font-semibold text-amber-700 dark:text-amber-400 mb-6 border border-amber-200 dark:border-amber-800/50">
                                <AlertCircle className="w-4 h-4" />
                                {RemoteConfigService.heroAnnouncementText}
                            </div>
                        ) : (
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-semibold text-primary mb-6 border border-border">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                Bangladesh&apos;s biggest dog community platform
                            </div>
                        )}
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } } }}>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground dark:text-white leading-[1.1] mb-6 font-heading">
                            Every Dog Deserves a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Loving Home</span>
                        </h1>
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } } }}>
                        <p className="text-xl text-muted-foreground dark:text-stone-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            Bangladesh&apos;s open community platform supporting dog rescuers, fosters, and adopters with verified care and resources.
                        </p>
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } } }}>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start pt-2 sm:pt-4 w-full sm:w-auto">
                            <Link href="/adopt" className="w-full sm:w-auto">
                                <Button size="xl" className="group w-full sm:w-auto rounded-full pl-5 pr-4 sm:pl-6 sm:pr-5 gap-3 justify-between sm:justify-center">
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
                                <Button size="xl" variant="outline" className="group w-full sm:w-auto rounded-full pl-5 pr-4 sm:pl-6 sm:pr-5 gap-3 justify-between sm:justify-center">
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
                </motion.div>

                {/* Hero Newborn Stray Puppy Visual — Clean Design with No Text Overlay */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative order-1 lg:order-2 flex justify-center mb-8 lg:mb-0"
                >
                    <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
                        <div className="relative aspect-[4/5] w-full rounded-[2rem] overflow-hidden bg-stone-100 dark:bg-zinc-900 border border-stone-200/80 dark:border-zinc-800/80 shadow-[0_20px_50px_rgba(28,25,23,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                            <Image
                                src="/assets/hero-newborn-puppy.jpg"
                                alt="Rescued newborn native Bangladeshi Desi stray puppy resting warmly"
                                fill
                                priority
                                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 420px, 420px"
                                decoding="async"
                                className="object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02] will-change-transform"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                        </div>

                        {/* Subtle Floating Status Badge (positioned outside overflow-hidden so it never clips) */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="absolute -bottom-4 left-4 sm:-left-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-stone-200/80 dark:border-zinc-800 flex items-center gap-3 z-20 hardware-accelerated"
                        >
                            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-secondary rounded-full flex items-center justify-center text-primary shrink-0">
                                <Users className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                                <p className="font-bold text-xs sm:text-sm text-foreground dark:text-stone-100 leading-tight">Community Support Platform</p>
                                <p className="text-[11px] text-muted-foreground leading-tight">Connecting Rescuers &amp; Adopters</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
