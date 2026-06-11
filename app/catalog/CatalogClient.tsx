"use client";

import { useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X, Filter } from "lucide-react";
import { Product } from "@prisma/client";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { PRICE_RANGES } from "@/lib/constants";

interface Props {
    products: Product[];
    brands: string[];
    initialFilters?: {
        brand?: string;
        minPrice?: string;
        maxPrice?: string;
        search?: string;
        sort?: string;
    };
}

export function CatalogClient({ products, brands, initialFilters = {} }: Props) {
    const router = useRouter();
    const pathname = usePathname();
    const [search, setSearch] = useState(initialFilters.search || "");
    const [selectedBrand, setSelectedBrand] = useState(initialFilters.brand || "");
    const [priceRange, setPriceRange] = useState(
        initialFilters.minPrice
            ? `${initialFilters.minPrice}-${initialFilters.maxPrice || ""}`
            : ""
    );
    const [sort, setSort] = useState(initialFilters.sort || "");
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = useCallback(() => {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (selectedBrand) params.set("brand", selectedBrand);
        if (sort) params.set("sort", sort);
        if (priceRange) {
            const [min, max] = priceRange.split("-");
            if (min) params.set("minPrice", min);
            if (max) params.set("maxPrice", max);
        }
        router.push(`${pathname}?${params.toString()}`);
    }, [search, selectedBrand, priceRange, sort, router, pathname]);

    const clearFilters = () => {
        setSearch("");
        setSelectedBrand("");
        setPriceRange("");
        setSort("");
        router.push(pathname);
    };

    const hasActiveFilters = search || selectedBrand || priceRange || sort;

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Header */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 py-14 px-4 sm:px-6 lg:px-8">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                            Mobile Catalog
                        </h1>
                        <p className="text-white/70">
                            {products.length} phones available
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Search bar */}
                <div className="flex gap-3 mb-6">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search phones, brands..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
                            className="w-full h-11 pl-11 pr-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                            aria-label="Search mobiles"
                        />
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => setShowFilters(!showFilters)}
                        className="gap-2 shrink-0"
                    >
                        <SlidersHorizontal className="h-4 w-4" />
                        <span className="hidden sm:inline">Filters</span>
                        {hasActiveFilters && (
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                        )}
                    </Button>
                    <Button onClick={applyFilters} className="shrink-0">
                        Search
                    </Button>
                </div>

                {/* Filters panel */}
                {showFilters && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 mb-6 border border-gray-100 dark:border-gray-800"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Select
                                label="Brand"
                                options={[
                                    { label: "All Brands", value: "" },
                                    ...brands.map((b) => ({ label: b, value: b })),
                                ]}
                                value={selectedBrand}
                                onChange={(e) => setSelectedBrand(e.target.value)}
                            />

                            <Select
                                label="Price Range"
                                options={[
                                    { label: "All Prices", value: "" },
                                    ...PRICE_RANGES.map((r) => ({
                                        label: r.label,
                                        value:
                                            r.max === Infinity
                                                ? `${r.min}-`
                                                : `${r.min}-${r.max}`,
                                    })),
                                ]}
                                value={priceRange}
                                onChange={(e) => setPriceRange(e.target.value)}
                            />

                            <Select
                                label="Sort By"
                                options={[
                                    { label: "Newest First", value: "" },
                                    { label: "Price: Low to High", value: "price-asc" },
                                    { label: "Price: High to Low", value: "price-desc" },
                                    { label: "Name A-Z", value: "name-asc" },
                                ]}
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            />
                        </div>

                        <div className="flex justify-between mt-4">
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600 transition-colors"
                                >
                                    <X className="h-3.5 w-3.5" />
                                    Clear all filters
                                </button>
                            )}
                            <Button onClick={applyFilters} className="ml-auto">
                                Apply Filters
                            </Button>
                        </div>
                    </motion.div>
                )}

                {/* Active filter tags */}
                {hasActiveFilters && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        {selectedBrand && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-medium rounded-full">
                                Brand: {selectedBrand}
                                <button onClick={() => { setSelectedBrand(""); }}>
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {search && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-medium rounded-full">
                                Search: {search}
                                <button onClick={() => setSearch("")}>
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                    </div>
                )}

                {/* Results */}
                {products.length === 0 ? (
                    <div className="py-20 text-center">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            No phones found
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                            Try adjusting your filters or search terms
                        </p>
                        <Button onClick={clearFilters} variant="outline">
                            Clear filters
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {products.map((product, index) => (
                            <ProductCard key={product.id} product={product} index={index} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
