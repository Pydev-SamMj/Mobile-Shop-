"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Product } from "@prisma/client";
import { ProductCard } from "@/components/catalog/ProductCard";

interface Props {
    products: Product[];
}

export function LatestArrivals({ products }: Props) {
    if (products.length === 0) return null;

    return (
        <section className="py-16 bg-white dark:bg-gray-950">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between mb-10"
                >
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium mb-3">
                            <Sparkles className="h-3 w-3" />
                            Just In
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Latest Arrivals
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Freshly stocked — be the first to grab them
                        </p>
                    </div>
                    <Link
                        href="/catalog?filter=latest"
                        className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                    >
                        See all <ArrowRight className="h-4 w-4" />
                    </Link>
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                    {products.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} compact />
                    ))}
                </div>
            </div>
        </section>
    );
}
