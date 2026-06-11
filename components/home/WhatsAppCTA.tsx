"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SHOP_INFO } from "@/lib/constants";

export function WhatsAppCTA() {
    return (
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                backgroundSize: "25px 25px",
            }} />
            <div className="relative container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm mb-6 mx-auto">
                        <MessageCircle className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                        Have Questions? Let&apos;s Chat!
                    </h2>
                    <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
                        Get instant answers about pricing, availability, EMI options, and more.
                        Our team is ready to help you pick the perfect phone.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <a
                            href={`https://wa.me/${SHOP_INFO.whatsapp}?text=Hello, I want to know about your mobile phones.`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button
                                className="bg-white text-green-700 hover:bg-green-50 gap-2 shadow-xl"
                                size="lg"
                            >
                                <MessageCircle className="h-5 w-5" />
                                Chat on WhatsApp
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </a>
                        <a href={`tel:${SHOP_INFO.phone}`}>
                            <Button
                                variant="outline"
                                size="lg"
                                className="border-white/40 text-white bg-white/10 hover:bg-white/20 gap-2"
                            >
                                <Phone className="h-5 w-5" />
                                Call Us Now
                            </Button>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
