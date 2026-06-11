"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, Mail } from "lucide-react";
import { SHOP_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function StoreInfoSection() {
    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                        Visit Our Store
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400">
                        Come experience the latest smartphones in person
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Map placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-72 bg-gray-200 dark:bg-gray-800 rounded-3xl overflow-hidden relative"
                    >
                        <div className="absolute inset-0 flex items-center justify-center flex-col gap-3">
                            <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                <MapPin className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="text-center">
                                <p className="font-semibold text-gray-900 dark:text-white">{SHOP_INFO.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs text-center">
                                    {SHOP_INFO.address}
                                </p>
                            </div>
                            <a
                                href={`https://maps.google.com/?q=${encodeURIComponent(SHOP_INFO.address)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button variant="outline" size="sm">
                                    Open in Google Maps
                                </Button>
                            </a>
                        </div>
                    </motion.div>

                    {/* Store info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-5"
                    >
                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
                            <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                                <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white text-sm">Address</p>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{SHOP_INFO.address}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
                            <div className="h-10 w-10 rounded-xl bg-green-50 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                <Phone className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white text-sm">Phone</p>
                                <a href={`tel:${SHOP_INFO.phone}`} className="text-gray-500 dark:text-gray-400 text-sm mt-0.5 hover:text-blue-600 transition-colors">
                                    {SHOP_INFO.phone}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
                            <div className="h-10 w-10 rounded-xl bg-yellow-50 dark:bg-yellow-900/30 flex items-center justify-center flex-shrink-0">
                                <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white text-sm">Store Hours</p>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{SHOP_INFO.hours}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
                            <div className="h-10 w-10 rounded-xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                                <Mail className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white text-sm">Email</p>
                                <a href={`mailto:${SHOP_INFO.email}`} className="text-gray-500 dark:text-gray-400 text-sm mt-0.5 hover:text-blue-600 transition-colors">
                                    {SHOP_INFO.email}
                                </a>
                            </div>
                        </div>

                        <a
                            href={`https://wa.me/${SHOP_INFO.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button variant="whatsapp" className="w-full gap-2">
                                <MessageCircle className="h-5 w-5" />
                                Chat with us on WhatsApp
                            </Button>
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
