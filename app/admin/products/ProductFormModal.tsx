"use client";

import { useState, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createProduct, updateProduct } from "@/app/actions/admin";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
    onSuccess: () => void;
}

export function ProductFormModal({ isOpen, onClose, product, onSuccess }: Props) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!formRef.current) return;

        setLoading(true);
        setError(null);

        const formData = new FormData(formRef.current);
        const result = product
            ? await updateProduct(product.id, formData)
            : await createProduct(formData);

        if (result.success) {
            onSuccess();
        } else {
            setError(result.error || "Something went wrong");
        }

        setLoading(false);
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    {product ? "Edit Product" : "Add New Product"}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="h-8 w-8 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <Input
                                        label="Product Name *"
                                        name="name"
                                        defaultValue={product?.name}
                                        required
                                    />
                                    <Input
                                        label="Brand *"
                                        name="brand"
                                        defaultValue={product?.brand}
                                        required
                                    />
                                </div>

                                <div className="grid sm:grid-cols-3 gap-4">
                                    <Input
                                        label="Price (₹) *"
                                        name="price"
                                        type="number"
                                        defaultValue={product?.price}
                                        required
                                    />
                                    <Input
                                        label="RAM *"
                                        name="ram"
                                        placeholder="e.g. 8GB"
                                        defaultValue={product?.ram}
                                        required
                                    />
                                    <Input
                                        label="Storage *"
                                        name="storage"
                                        placeholder="e.g. 128GB"
                                        defaultValue={product?.storage}
                                        required
                                    />
                                </div>

                                <Input
                                    label="Stock Quantity *"
                                    name="stock"
                                    type="number"
                                    defaultValue={product?.stock}
                                    required
                                />

                                <Input
                                    label="Image URL"
                                    name="imageUrl"
                                    type="url"
                                    placeholder="https://..."
                                    defaultValue={product?.imageUrl || ""}
                                />

                                <Textarea
                                    label="Description"
                                    name="description"
                                    placeholder="Phone description..."
                                    defaultValue={product?.description || ""}
                                />

                                <Textarea
                                    label="All Image URLs (JSON array)"
                                    name="images"
                                    placeholder='["url1", "url2"]'
                                    defaultValue={product?.images || "[]"}
                                    rows={2}
                                />

                                <Textarea
                                    label="Available Colors (JSON array)"
                                    name="colors"
                                    placeholder='["Black", "White", "Blue"]'
                                    defaultValue={product?.colors || "[]"}
                                    rows={2}
                                />

                                <Textarea
                                    label="Full Specifications (JSON object)"
                                    name="specs"
                                    placeholder='{"Display": "6.7 AMOLED", "Battery": "5000mAh"}'
                                    defaultValue={product?.specs || "{}"}
                                    rows={4}
                                />

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {[
                                        { name: "featured", label: "Featured", defaultChecked: product?.featured },
                                        { name: "latest", label: "Latest", defaultChecked: product?.latest },
                                        { name: "emi", label: "EMI Available", defaultChecked: product?.emi },
                                        { name: "exchange", label: "Exchange", defaultChecked: product?.exchange },
                                    ].map((field) => (
                                        <label key={field.name} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                name={field.name}
                                                value="true"
                                                defaultChecked={field.defaultChecked ?? false}
                                                className="rounded border-gray-300"
                                            />
                                            <span className="text-sm text-gray-700 dark:text-gray-300">{field.label}</span>
                                        </label>
                                    ))}
                                </div>

                                {error && (
                                    <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                                        {error}
                                    </div>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                                        Cancel
                                    </Button>
                                    <Button type="submit" loading={loading} className="flex-1">
                                        {product ? "Update Product" : "Add Product"}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
