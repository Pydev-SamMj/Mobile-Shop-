"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Tag, Repeat2, CreditCard, GraduationCap, ArrowRight, MessageCircle } from "lucide-react";
import { Offer } from "@prisma/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SHOP_INFO } from "@/lib/constants";

const offerIcons = [Tag, Repeat2, CreditCard, GraduationCap];
const offerGradients = [
    "from-orange-400 to-pink-500",
    "from-blue-500 to-cyan-500",
    "from-violet-500 to-purple-600",
    "from-green-500 to-emerald-600",
    "from-yellow-400 to-orange-500",
    "from-pink-500 to-rose-600",
];

interface Props {
    offers: Offer[];
}

export function OffersPageClient({ offers }: Props) {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Hero */}
            <div className="bg-gradient-to-br from-orange-600 via-pink-600 to-violet-700 py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.08]" style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                    backgroundSize: "30px 30px",
                }} />
                <div className="relative container mx-auto max-w-7xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 mb-5 mx-auto">
                            <Tag className="h-8 w-8 text-white" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                            Hot Offers & Deals
                        </h1>
                        <p className="text-white/80 max-w-lg mx-auto">
                            Exclusive offers for our valued customers. Limited time — grab them before they&apos;re gone!
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                {offers.length === 0 ? (
                    <div className="py-20 text-center">
                        <div className="text-7xl mb-4">🎉</div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            Stay tuned!
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                            New offers are coming soon. Check back later.
                        </p>
                        <Link href="/catalog">
                            <Button>Browse Catalog</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offers.map((offer, index) => {
                            const Icon = offerIcons[index % offerIcons.length];
                            const gradient = offerGradients[index % offerGradients.length];
                            return (
                                <motion.div
                                    key={offer.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    {/* Card header */}
                                    <div className={`bg-gradient-to-br ${gradient} p-8 text-white`}>
                                        <div className="flex items-start justify-between">
                                            <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                                                <Icon className="h-7 w-7" />
                                            </div>
                                            {offer.badge && (
                                                <Badge className="bg-white/20 text-white border-white/30 text-xs">
                                                    {offer.badge}
                                                </Badge>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-bold mt-5 mb-1">{offer.title}</h3>
                                        {offer.description && (
                                            <p className="text-white/80 text-sm leading-relaxed">{offer.description}</p>
                                        )}
                                    </div>

                                    <div className="p-5">
                                        <a
                                            href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(`Hi, I want to know more about the "${offer.title}" offer.`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Button variant="whatsapp" className="w-full gap-2">
                                                <MessageCircle className="h-4 w-4" />
                                                Ask on WhatsApp
                                            </Button>
                                        </a>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 bg-gradient-to-r from-blue-600 to-violet-600 rounded-3xl p-8 sm:p-12 text-center text-white"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                        Want a custom deal?
                    </h2>
                    <p className="text-white/80 mb-8 max-w-md mx-auto">
                        Looking for a specific phone or have a budget in mind? Chat with us and we&apos;ll find the best deal for you.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <a
                            href={`https://wa.me/${SHOP_INFO.whatsapp}?text=Hi, I'm looking for the best deal on a smartphone.`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button className="bg-white text-blue-700 hover:bg-blue-50 gap-2 shadow-lg">
                                <MessageCircle className="h-5 w-5" />
                                Chat with us
                            </Button>
                        </a>
                        <Link href="/catalog">
                            <Button
                                variant="outline"
                                className="border-white/30 text-white bg-white/10 hover:bg-white/20 gap-2"
                            >
                                Browse Catalog
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
