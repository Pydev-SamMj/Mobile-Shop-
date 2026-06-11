"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Testimonial } from "@prisma/client";

interface Props {
    testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: Props) {
    if (testimonials.length === 0) return null;

    return (
        <section className="py-16 bg-white dark:bg-gray-950">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                        What Our Customers Say
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400">
                        Trusted by hundreds of happy customers
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow relative"
                        >
                            <Quote className="h-6 w-6 text-blue-200 dark:text-blue-900 absolute top-4 right-4" />
                            <div className="flex gap-1 mb-3">
                                {Array.from({ length: testimonial.rating }).map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                                &ldquo;{testimonial.review}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold">
                                    {testimonial.name[0]}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                        {testimonial.name}
                                    </p>
                                    {testimonial.location && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {testimonial.location}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
