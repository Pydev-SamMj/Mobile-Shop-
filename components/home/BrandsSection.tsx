"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BRANDS } from "@/lib/constants";

export function BrandsSection() {
    return (
        <section className="py-16 bg-white dark:bg-gray-950">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-10"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                        Popular Brands
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400">
                        We carry all major smartphone brands
                    </p>
                </motion.div>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                    {BRANDS.map((brand, index) => (
                        <motion.div
                            key={brand.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                            <Link
                                href={`/catalog?brand=${brand.name}`}
                                className="group flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200 hover:-translate-y-1"
                            >
                                <div
                                    className="h-12 w-12 rounded-xl flex items-center justify-center text-2xl font-bold text-white transition-transform group-hover:scale-110"
                                    style={{ backgroundColor: brand.color }}
                                >
                                    {brand.name[0]}
                                </div>
                                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {brand.name}
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
