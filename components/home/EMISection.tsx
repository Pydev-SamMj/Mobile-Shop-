"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CreditCard, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EMI_OPTIONS } from "@/lib/constants";
import { formatPrice, calculateEMI } from "@/lib/utils";

const SAMPLE_PRICE = 25000;

export function EMISection() {
    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                            <CreditCard className="h-4 w-4" />
                            Easy EMI
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            Buy now, Pay in easy installments
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                            No interest, no stress. Buy any smartphone above ₹10,000 on convenient
                            monthly installments with zero processing fee.
                        </p>

                        <ul className="space-y-3 mb-8">
                            {[
                                "Zero interest on all smartphones",
                                "Flexible tenure: 3 to 12 months",
                                "Instant approval process",
                                "Available on all major brands",
                                "No hidden charges",
                            ].map((point) => (
                                <li key={point} className="flex items-center gap-3">
                                    <div className="h-5 w-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                        <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-gray-700 dark:text-gray-300 text-sm">{point}</span>
                                </li>
                            ))}
                        </ul>

                        <Link href="/catalog?emi=true">
                            <Button variant="default" className="gap-2">
                                Browse EMI Eligible Phones
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Right: EMI calculator card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card rounded-3xl p-8"
                    >
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            EMI Preview
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                            For a phone priced at{" "}
                            <span className="text-blue-600 dark:text-blue-400 font-semibold">
                                {formatPrice(SAMPLE_PRICE)}
                            </span>
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            {EMI_OPTIONS.map((option) => (
                                <div
                                    key={option.months}
                                    className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700"
                                >
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                        {option.label}
                                    </p>
                                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                                        {formatPrice(calculateEMI(SAMPLE_PRICE, option.months))}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">per month</p>
                                    <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">
                                        0% Interest
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="mt-6 text-xs text-gray-400 dark:text-gray-500 text-center">
                            * Visit the store for exact EMI calculation on your chosen device.
                            Terms and conditions apply.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
