"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Tag, Repeat2, CreditCard, GraduationCap } from "lucide-react";
import { Offer } from "@prisma/client";
import { Badge } from "@/components/ui/Badge";

interface Props {
    offers: Offer[];
}

const offerIcons = [Tag, Repeat2, CreditCard, GraduationCap];
const offerGradients = [
    "from-orange-500 to-pink-600",
    "from-blue-500 to-cyan-600",
    "from-violet-500 to-purple-600",
    "from-green-500 to-emerald-600",
];

export function OffersSection({ offers }: Props) {
    if (offers.length === 0) return null;

    return (
        <section className="py-16 bg-gradient-to-br from-blue-950 via-indigo-950 to-violet-950 relative overflow-hidden">
            {/* BG decoration */}
            <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                backgroundSize: "30px 30px",
            }} />

            <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between mb-10"
                >
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                            Hot Offers
                        </h2>
                        <p className="text-white/60">
                            Limited time deals you can&apos;t miss
                        </p>
                    </div>
                    <Link
                        href="/offers"
                        className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-300 hover:text-blue-200 transition-colors"
                    >
                        All offers <ArrowRight className="h-4 w-4" />
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {offers.map((offer, index) => {
                        const Icon = offerIcons[index % offerIcons.length];
                        const gradient = offerGradients[index % offerGradients.length];
                        return (
                            <motion.div
                                key={offer.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors group"
                            >
                                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                                    <Icon className="h-6 w-6 text-white" />
                                </div>
                                {offer.badge && (
                                    <Badge className="mb-3 bg-white/20 text-white border-white/30">
                                        {offer.badge}
                                    </Badge>
                                )}
                                <h3 className="font-semibold text-white mb-2">{offer.title}</h3>
                                {offer.description && (
                                    <p className="text-white/60 text-sm leading-relaxed">{offer.description}</p>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
