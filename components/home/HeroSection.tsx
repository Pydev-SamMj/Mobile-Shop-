"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Star, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SHOP_INFO } from "@/lib/constants";

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-600/5 blur-3xl" />

                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm mb-6"
                        >
                            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                            Open Today • {SHOP_INFO.hours.split(",")[0]}
                        </motion.div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            Your City&apos;s{" "}
                            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                                Best Mobile
                            </span>{" "}
                            Showroom
                        </h1>

                        <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-lg">
                            Explore the latest smartphones from Samsung, Apple, OnePlus & more. Genuine products, best prices, easy EMI, and great exchange deals.
                        </p>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-6 mb-10">
                            {[
                                { value: "500+", label: "Happy Customers" },
                                { value: "50+", label: "Brands & Models" },
                                { value: "0%", label: "EMI Available" },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                                    <p className="text-sm text-white/60">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/catalog">
                                <Button variant="gradient" size="lg" className="gap-2">
                                    Browse Mobiles
                                    <ArrowRight className="h-5 w-5" />
                                </Button>
                            </Link>
                            <a
                                href={`https://wa.me/${SHOP_INFO.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="gap-2 border-white/20 text-white bg-white/10 hover:bg-white/20"
                                >
                                    <MessageCircle className="h-5 w-5" />
                                    WhatsApp Us
                                </Button>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right: Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="hidden lg:flex justify-center"
                    >
                        <div className="relative">
                            {/* Main phone mockup */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="relative z-10"
                            >
                                <div className="w-64 h-[520px] rounded-[44px] bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-white/20 shadow-2xl flex flex-col items-center justify-center p-6">
                                    <div className="w-24 h-2 rounded-full bg-gray-700 mb-6" />
                                    <div className="w-full h-full rounded-3xl bg-gradient-to-br from-blue-600 to-violet-700 flex flex-col items-center justify-center gap-4 p-6">
                                        <div className="text-white text-6xl">📱</div>
                                        <p className="text-white font-bold text-lg text-center">Latest Smartphones</p>
                                        <p className="text-white/70 text-sm text-center">Best prices in town</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating cards */}
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute -left-16 top-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-xl"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                                        <Star className="h-4 w-4 text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-white text-xs font-semibold">4.9 Rating</p>
                                        <p className="text-white/60 text-[10px]">500+ reviews</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -right-14 bottom-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-xl"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-xl bg-green-500/20 flex items-center justify-center">
                                        <Shield className="h-4 w-4 text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-white text-xs font-semibold">Genuine</p>
                                        <p className="text-white/60 text-[10px]">100% Original</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                                className="absolute -right-12 top-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-xl"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-xl bg-blue-500/20 flex items-center justify-center">
                                        <Zap className="h-4 w-4 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-white text-xs font-semibold">0% EMI</p>
                                        <p className="text-white/60 text-[10px]">Up to 12 months</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 60L48 50C96 40 192 20 288 15C384 10 480 20 576 30C672 40 768 50 864 45C960 40 1056 20 1152 12C1248 5 1344 10 1392 12L1440 15V60H0Z"
                        className="fill-white dark:fill-gray-950"
                    />
                </svg>
            </div>
        </section>
    );
}
