"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit, Trash2, Search, Star, Package } from "lucide-react";
import { Product } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { deleteProduct } from "@/app/actions/admin";
import { ProductFormModal } from "./ProductFormModal";

interface Props {
    products: Product[];
}

export function ProductsClient({ products: initialProducts }: Props) {
    const router = useRouter();
    const [products, setProducts] = useState(initialProducts);
    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editProduct, setEditProduct] = useState<Product | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const filtered = products.filter(
        (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.brand.toLowerCase().includes(search.toLowerCase())
    );

    async function handleDelete(id: string) {
        if (!confirm("Delete this product? This action cannot be undone.")) return;
        setDeletingId(id);
        await deleteProduct(id);
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setDeletingId(null);
        router.refresh();
    }

    function handleEdit(product: Product) {
        setEditProduct(product);
        setModalOpen(true);
    }

    function handleAdd() {
        setEditProduct(null);
        setModalOpen(true);
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">{products.length} products</p>
                </div>
                <Button onClick={handleAdd} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Product
                </Button>
            </div>

            {/* Search */}
            <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-sm h-10 pl-11 pr-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <Package className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-500 dark:text-gray-400">No products found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100 dark:border-gray-800">
                                    <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Product
                                    </th>
                                    <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">
                                        Brand
                                    </th>
                                    <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">
                                        Stock
                                    </th>
                                    <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                                        Status
                                    </th>
                                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                                {filtered.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                                                    📱
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[200px]">
                                                        {product.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                                        {product.ram} / {product.storage}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 hidden sm:table-cell">
                                            <span className="text-sm text-gray-700 dark:text-gray-300">{product.brand}</span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                                {formatPrice(product.price)}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 hidden md:table-cell">
                                            <span className={`text-sm ${product.stock > 0 ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
                                                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 hidden lg:table-cell">
                                            <div className="flex gap-1.5 flex-wrap">
                                                {product.featured && (
                                                    <Badge className="text-[10px] py-0.5 gap-1">
                                                        <Star className="h-2.5 w-2.5" /> Featured
                                                    </Badge>
                                                )}
                                                {product.latest && (
                                                    <Badge className="text-[10px] py-0.5 bg-violet-600">
                                                        New
                                                    </Badge>
                                                )}
                                                {product.emi && (
                                                    <Badge variant="secondary" className="text-[10px] py-0.5">
                                                        EMI
                                                    </Badge>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(product)}
                                                    className="h-8 w-8 flex items-center justify-center rounded-xl text-gray-500 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors"
                                                    aria-label={`Edit ${product.name}`}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    disabled={deletingId === product.id}
                                                    className="h-8 w-8 flex items-center justify-center rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400 transition-colors disabled:opacity-50"
                                                    aria-label={`Delete ${product.name}`}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <ProductFormModal
                isOpen={modalOpen}
                onClose={() => { setModalOpen(false); setEditProduct(null); }}
                product={editProduct}
                onSuccess={() => { router.refresh(); setModalOpen(false); }}
            />
        </div>
    );
}
