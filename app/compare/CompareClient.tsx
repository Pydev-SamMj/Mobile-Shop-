"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { X, Plus, GitCompare } from "lucide-react";
import { Product } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { formatPrice } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

interface ProductBasic {
    id: string;
    name: string;
    brand: string;
}

interface Props {
    initialProducts: Product[];
    allProducts: ProductBasic[];
}

const SPEC_KEYS = [
    "Display",
    "Processor",
    "Battery",
    "Camera",
    "Front Camera",
    "OS",
    "Network",
    "Charging",
];

export function CompareClient({ initialProducts, allProducts }: Props) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [enquiryProduct, setEnquiryProduct] = useState<{ id: string; name: string } | null>(null);

    function addProduct(id: string, productData: Product) {
        if (products.find((p) => p.id === id)) return;
        if (products.length >= 3) return;
        setProducts((prev) => [...prev, productData]);
    }

    function removeProduct(id: string) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    }

    const availableProducts = allProducts.filter(
        (p) => !products.find((cp) => cp.id === p.id)
    );

    function getSpec(product: Product, key: string): string {
        try {
            const specs = JSON.parse(product.specs || "{}");
            return specs[key] || "-";
        } catch {
            return "-";
        }
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Header */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 py-14 px-4">
                <div className="container mx-auto max-w-7xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/20 mb-4 mx-auto">
                            <GitCompare className="h-7 w-7 text-blue-400" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                            Compare Mobiles
                        </h1>
                        <p className="text-white/70">
                            Add up to 3 phones and compare specs side by side
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Add products bar */}
                {products.length < 3 && availableProducts.length > 0 && (
                    <div className="flex gap-3 mb-8 flex-wrap">
                        <div className="flex-1 min-w-[200px]">
                            <Select
                                options={[
                                    { label: "Select a phone to compare...", value: "" },
                                    ...availableProducts.map((p) => ({
                                        label: `${p.brand} ${p.name}`,
                                        value: p.id,
                                    })),
                                ]}
                                onChange={async (e) => {
                                    if (!e.target.value) return;
                                    // Fetch product data
                                    const res = await fetch(`/api/products/${e.target.value}`);
                                    if (res.ok) {
                                        const data = await res.json();
                                        addProduct(e.target.value, data);
                                    }
                                    e.target.value = "";
                                }}
                            />
                        </div>
                    </div>
                )}

                {products.length === 0 ? (
                    <div className="py-20 text-center">
                        <div className="text-7xl mb-4">📱</div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            No phones selected
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                            Select phones from the dropdown above or from the catalog
                        </p>
                        <Link href="/catalog">
                            <Button>Browse Catalog</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr>
                                    <th className="w-36 sm:w-48 text-left py-4 pr-4 font-medium text-gray-500 dark:text-gray-400 text-sm">
                                        Feature
                                    </th>
                                    {products.map((product) => (
                                        <th key={product.id} className="p-4 min-w-[180px]">
                                            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 relative">
                                                <button
                                                    onClick={() => removeProduct(product.id)}
                                                    className="absolute top-2 right-2 h-6 w-6 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 transition-colors"
                                                    aria-label={`Remove ${product.name}`}
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                                <div className="h-32 w-full relative mb-3">
                                                    {product.imageUrl ? (
                                                        <Image
                                                            src={product.imageUrl}
                                                            alt={product.name}
                                                            fill
                                                            className="object-contain"
                                                            sizes="180px"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center justify-center h-full text-5xl">📱</div>
                                                    )}
                                                </div>
                                                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                                                    {product.brand}
                                                </p>
                                                <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                                                    {product.name}
                                                </p>
                                                <p className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                                                    {formatPrice(product.price)}
                                                </p>
                                                <Button
                                                    variant="whatsapp"
                                                    size="sm"
                                                    className="w-full mt-3 text-xs gap-1"
                                                    onClick={() => setEnquiryProduct({ id: product.id, name: product.name })}
                                                >
                                                    <MessageCircle className="h-3.5 w-3.5" />
                                                    Enquire
                                                </Button>
                                            </div>
                                        </th>
                                    ))}
                                    {products.length < 3 && (
                                        <th className="p-4 min-w-[180px]">
                                            <Link href="/catalog">
                                                <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-blue-400 transition-colors cursor-pointer flex flex-col items-center justify-center h-[260px] gap-3 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                                                    <Plus className="h-8 w-8" />
                                                    <p className="text-sm font-medium">Add Phone</p>
                                                </div>
                                            </Link>
                                        </th>
                                    )}
                                </tr>
                            </thead>

                            <tbody>
                                {/* Basic specs */}
                                {[
                                    { label: "RAM", getValue: (p: Product) => p.ram },
                                    { label: "Storage", getValue: (p: Product) => p.storage },
                                    {
                                        label: "In Stock",
                                        getValue: (p: Product) =>
                                            p.stock > 0 ? `✅ Yes (${p.stock})` : "❌ No",
                                    },
                                    { label: "EMI", getValue: (p: Product) => (p.emi ? "✅ Available" : "❌ No") },
                                    { label: "Exchange", getValue: (p: Product) => (p.exchange ? "✅ Available" : "❌ No") },
                                    ...SPEC_KEYS.map((key) => ({
                                        label: key,
                                        getValue: (p: Product) => getSpec(p, key),
                                    })),
                                ].map((row, i) => (
                                    <tr
                                        key={row.label}
                                        className={i % 2 === 0 ? "bg-gray-50 dark:bg-gray-900/50" : ""}
                                    >
                                        <td className="py-3 pr-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                                            {row.label}
                                        </td>
                                        {products.map((product) => (
                                            <td key={product.id} className="p-3 text-sm text-gray-900 dark:text-white">
                                                {row.getValue(product)}
                                            </td>
                                        ))}
                                        {products.length < 3 && <td />}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {enquiryProduct && (
                <EnquiryModal
                    isOpen={true}
                    onClose={() => setEnquiryProduct(null)}
                    product={enquiryProduct}
                />
            )}
        </div>
    );
}
