"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Eye, Zap, Repeat2 } from "lucide-react";
import { Product } from "@prisma/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { useState } from "react";

interface Props {
    product: Product;
    index?: number;
    compact?: boolean;
}

export function ProductCard({ product, index = 0, compact = false }: Props) {
    const [enquiryOpen, setEnquiryOpen] = useState(false);
    const isOutOfStock = product.stock === 0;

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-gray-900/50 hover:-translate-y-1 transition-all duration-300"
            >
                {/* Image */}
                <div className="relative aspect-square bg-gray-50 dark:bg-gray-800 overflow-hidden">
                    {product.imageUrl ? (
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-7xl">📱</span>
                        </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        {product.featured && (
                            <Badge variant="default" className="text-[10px] px-2 py-0.5">
                                Featured
                            </Badge>
                        )}
                        {product.latest && (
                            <Badge className="text-[10px] px-2 py-0.5 bg-violet-600">
                                New
                            </Badge>
                        )}
                        {isOutOfStock && (
                            <Badge variant="destructive" className="text-[10px] px-2 py-0.5">
                                Out of Stock
                            </Badge>
                        )}
                    </div>

                    {/* Hover actions */}
                    {!compact && (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                            <Link href={`/catalog/${product.slug}`}>
                                <button className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-gray-900 hover:bg-blue-600 hover:text-white transition-colors shadow-lg">
                                    <Eye className="h-4 w-4" />
                                </button>
                            </Link>
                            <button
                                onClick={() => setEnquiryOpen(true)}
                                className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-gray-900 hover:bg-green-600 hover:text-white transition-colors shadow-lg"
                                aria-label="Enquire"
                            >
                                <MessageCircle className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className={compact ? "p-3" : "p-4"}>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">
                        {product.brand}
                    </p>
                    <h3 className={`font-semibold text-gray-900 dark:text-white leading-tight mb-2 ${compact ? "text-sm" : ""} line-clamp-2`}>
                        {product.name}
                    </h3>

                    {!compact && (
                        <div className="flex items-center gap-3 mb-3">
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-lg">
                                <span className="font-medium">{product.ram}</span>
                                <span>RAM</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-lg">
                                <span className="font-medium">{product.storage}</span>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center justify-between mb-3">
                        <p className={`font-bold text-gray-900 dark:text-white ${compact ? "text-base" : "text-xl"}`}>
                            {formatPrice(product.price)}
                        </p>
                        {!compact && (
                            <div className="flex gap-1.5">
                                {product.emi && (
                                    <span title="EMI Available">
                                        <Zap className="h-4 w-4 text-blue-500" />
                                    </span>
                                )}
                                {product.exchange && (
                                    <span title="Exchange Available">
                                        <Repeat2 className="h-4 w-4 text-green-500" />
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    {!compact && (
                        <div className="flex gap-2">
                            <Link href={`/catalog/${product.slug}`} className="flex-1">
                                <Button variant="outline" size="sm" className="w-full text-xs">
                                    <Eye className="h-3.5 w-3.5" />
                                    View Details
                                </Button>
                            </Link>
                            <Button
                                variant="whatsapp"
                                size="sm"
                                className="flex-1 text-xs"
                                onClick={() => setEnquiryOpen(true)}
                                disabled={isOutOfStock}
                            >
                                <MessageCircle className="h-3.5 w-3.5" />
                                Enquire
                            </Button>
                        </div>
                    )}

                    {compact && (
                        <Link href={`/catalog/${product.slug}`}>
                            <Button variant="outline" size="sm" className="w-full text-xs mt-1">
                                View
                            </Button>
                        </Link>
                    )}
                </div>
            </motion.div>

            <EnquiryModal
                isOpen={enquiryOpen}
                onClose={() => setEnquiryOpen(false)}
                product={{ id: product.id, name: product.name }}
            />
        </>
    );
}
