"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    MessageCircle,
    Phone,
    Check,
    X,
    ChevronLeft,
    Zap,
    Repeat2,
    GitCompare,
    Share2,
    Star,
} from "lucide-react";
import { Product } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ProductCard } from "@/components/catalog/ProductCard";
import { formatPrice, calculateEMI, generateWhatsAppUrl, generateEnquiryWhatsAppMessage } from "@/lib/utils";
import { EMI_OPTIONS, SHOP_INFO } from "@/lib/constants";

interface Props {
    product: Product;
    relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: Props) {
    const [enquiryOpen, setEnquiryOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);

    const images: string[] = (() => {
        try { return JSON.parse(product.images || "[]"); } catch { return []; }
    })();
    const colors: string[] = (() => {
        try { return JSON.parse(product.colors || "[]"); } catch { return []; }
    })();
    const specs: Record<string, string> = (() => {
        try { return JSON.parse(product.specs || "{}"); } catch { return {}; }
    })();

    const displayImages = images.length > 0 ? images : product.imageUrl ? [product.imageUrl] : [];
    const isOutOfStock = product.stock === 0;

    function handleWhatsAppEnquiry() {
        const message = generateEnquiryWhatsAppMessage({
            customerName: "Customer",
            phoneNumber: "Please share your number",
            productName: product.name,
            message: `I'm interested in ${product.name} (${formatPrice(product.price)}). Please contact me.`,
        });
        const url = generateWhatsAppUrl(SHOP_INFO.whatsapp, message);
        window.open(url, "_blank");
    }

    function handleShare() {
        if (navigator.share) {
            navigator.share({
                title: product.name,
                text: `Check out ${product.name} at ${formatPrice(product.price)}`,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
        }
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Breadcrumb */}
            <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-3">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-gray-500 hover:text-blue-600 transition-colors">
                            Home
                        </Link>
                        <span className="text-gray-300 dark:text-gray-600">/</span>
                        <Link href="/catalog" className="text-gray-500 hover:text-blue-600 transition-colors">
                            Catalog
                        </Link>
                        <span className="text-gray-300 dark:text-gray-600">/</span>
                        <span className="text-gray-900 dark:text-white font-medium truncate max-w-[200px]">
                            {product.name}
                        </span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Back button */}
                <Link
                    href="/catalog"
                    className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors"
                >
                    <ChevronLeft className="h-4 w-4" />
                    Back to Catalog
                </Link>

                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Images */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        {/* Main image */}
                        <div className="aspect-square relative rounded-3xl overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                            {displayImages[selectedImage] ? (
                                <Image
                                    src={displayImages[selectedImage]}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-6"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    priority
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-9xl">
                                    📱
                                </div>
                            )}

                            {product.featured && (
                                <Badge className="absolute top-4 left-4">Featured</Badge>
                            )}
                            {isOutOfStock && (
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <Badge variant="destructive" className="text-base px-4 py-2">
                                        Out of Stock
                                    </Badge>
                                </div>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {displayImages.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {displayImages.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className={`relative h-20 w-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i
                                                ? "border-blue-600"
                                                : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                                            }`}
                                        aria-label={`View image ${i + 1}`}
                                    >
                                        <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Product Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                            {product.brand}
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                            {product.name}
                        </h1>

                        {/* Badges row */}
                        <div className="flex flex-wrap gap-2 mb-5">
                            {product.emi && (
                                <Badge className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 gap-1">
                                    <Zap className="h-3 w-3" /> EMI Available
                                </Badge>
                            )}
                            {product.exchange && (
                                <Badge className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800 gap-1">
                                    <Repeat2 className="h-3 w-3" /> Exchange Offer
                                </Badge>
                            )}
                            <Badge
                                variant={isOutOfStock ? "destructive" : "success"}
                                className="gap-1"
                            >
                                {isOutOfStock ? (
                                    <><X className="h-3 w-3" /> Out of Stock</>
                                ) : (
                                    <><Check className="h-3 w-3" /> In Stock ({product.stock} units)</>
                                )}
                            </Badge>
                        </div>

                        {/* Price */}
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 mb-6">
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                                {formatPrice(product.price)}
                            </p>
                            {product.emi && (
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    or {formatPrice(calculateEMI(product.price))} /month (0% EMI, 12 months)
                                </p>
                            )}
                        </div>

                        {/* Colors */}
                        {colors.length > 0 && (
                            <div className="mb-6">
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Available Colors: <span className="text-gray-500">{colors[selectedColor]}</span>
                                </p>
                                <div className="flex gap-2">
                                    {colors.map((color, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedColor(i)}
                                            className={`px-3 py-1.5 text-xs rounded-xl border transition-all ${selectedColor === i
                                                    ? "border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium"
                                                    : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300"
                                                }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quick specs */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3">
                                <p className="text-xs text-gray-500 dark:text-gray-400">RAM</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{product.ram}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3">
                                <p className="text-xs text-gray-500 dark:text-gray-400">Storage</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{product.storage}</p>
                            </div>
                        </div>

                        {/* Description */}
                        {product.description && (
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                                {product.description}
                            </p>
                        )}

                        {/* Action buttons */}
                        <div className="space-y-3">
                            <Button
                                variant="whatsapp"
                                size="lg"
                                className="w-full gap-2"
                                onClick={() => setEnquiryOpen(true)}
                                disabled={isOutOfStock}
                            >
                                <MessageCircle className="h-5 w-5" />
                                Enquire on WhatsApp
                            </Button>
                            <div className="grid grid-cols-2 gap-3">
                                <a href={`tel:${SHOP_INFO.phone}`}>
                                    <Button variant="outline" size="lg" className="w-full gap-2">
                                        <Phone className="h-4 w-4" />
                                        Request Callback
                                    </Button>
                                </a>
                                <Link href={`/compare?add=${product.id}`}>
                                    <Button variant="outline" size="lg" className="w-full gap-2">
                                        <GitCompare className="h-4 w-4" />
                                        Compare
                                    </Button>
                                </Link>
                            </div>
                            <button
                                onClick={handleShare}
                                className="w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors py-2"
                            >
                                <Share2 className="h-4 w-4" />
                                Share this phone
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Full Specifications */}
                {Object.keys(specs).length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                            Full Specifications
                        </h2>
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
                            {Object.entries(specs).map(([key, value], i) => (
                                <div
                                    key={key}
                                    className={`flex gap-4 px-6 py-4 ${i % 2 === 0
                                            ? "bg-white dark:bg-gray-950"
                                            : "bg-gray-50 dark:bg-gray-900"
                                        }`}
                                >
                                    <span className="w-40 text-sm font-medium text-gray-500 dark:text-gray-400 flex-shrink-0">
                                        {key}
                                    </span>
                                    <span className="text-sm text-gray-900 dark:text-white">{value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* EMI Info */}
                {product.emi && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800"
                    >
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Zap className="h-5 w-5 text-blue-600" />
                            EMI Options
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {EMI_OPTIONS.map((option) => (
                                <div key={option.months} className="bg-white dark:bg-gray-900 rounded-xl p-4 text-center shadow-sm">
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{option.label}</p>
                                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                                        {formatPrice(calculateEMI(product.price, option.months))}
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400 font-medium">0% Interest</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                            More from {product.brand}
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                            {relatedProducts.map((p, i) => (
                                <ProductCard key={p.id} product={p} index={i} compact />
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>

            <EnquiryModal
                isOpen={enquiryOpen}
                onClose={() => setEnquiryOpen(false)}
                product={{ id: product.id, name: product.name }}
            />
        </div>
    );
}
