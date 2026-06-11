import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { CatalogClient } from "./CatalogClient";

export const metadata: Metadata = {
    title: "Mobile Catalog",
    description:
        "Browse our complete collection of smartphones. Filter by brand, price, and specs.",
};

interface SearchParams {
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    search?: string;
    sort?: string;
    filter?: string;
    emi?: string;
}

export default async function CatalogPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const params = await searchParams;

    // Build Prisma where clause — SQLite supports contains/equals case-insensitive via mode
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: Record<string, any> = {};

    if (params.brand) {
        where.brand = { equals: params.brand };
    }

    if (params.minPrice || params.maxPrice) {
        where.price = {
            ...(params.minPrice ? { gte: Number(params.minPrice) } : {}),
            ...(params.maxPrice ? { lte: Number(params.maxPrice) } : {}),
        };
    }

    if (params.search) {
        where.OR = [
            { name: { contains: params.search } },
            { brand: { contains: params.search } },
            { description: { contains: params.search } },
        ];
    }

    if (params.filter === "latest") {
        where.latest = true;
    }

    if (params.emi === "true") {
        where.emi = true;
    }

    let orderBy: Record<string, string> = { createdAt: "desc" };
    if (params.sort === "price-asc") orderBy = { price: "asc" };
    if (params.sort === "price-desc") orderBy = { price: "desc" };
    if (params.sort === "name-asc") orderBy = { name: "asc" };

    const [products, brands] = await Promise.all([
        prisma.product.findMany({ where, orderBy }),
        prisma.product.findMany({
            select: { brand: true },
            distinct: ["brand"],
            orderBy: { brand: "asc" },
        }),
    ]);

    return (
        <CatalogClient
            products={products}
            brands={brands.map((b) => b.brand)}
            initialFilters={{
                brand: params.brand,
                minPrice: params.minPrice,
                maxPrice: params.maxPrice,
                search: params.search,
                sort: params.sort,
            }}
        />
    );
}
