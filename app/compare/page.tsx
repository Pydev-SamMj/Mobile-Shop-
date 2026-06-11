import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { CompareClient } from "./CompareClient";

export const metadata: Metadata = {
    title: "Compare Mobiles",
    description: "Compare up to 3 smartphones side by side to find your perfect match.",
};

interface SearchParams {
    add?: string;
    ids?: string;
}

export default async function ComparePage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const params = await searchParams;

    let productIds: string[] = [];
    if (params.ids) {
        productIds = params.ids.split(",").slice(0, 3);
    } else if (params.add) {
        productIds = [params.add];
    }

    const [selectedProducts, allProducts] = await Promise.all([
        productIds.length > 0
            ? prisma.product.findMany({ where: { id: { in: productIds } } })
            : Promise.resolve([]),
        prisma.product.findMany({ select: { id: true, name: true, brand: true }, orderBy: { brand: "asc" } }),
    ]);

    return (
        <CompareClient
            initialProducts={selectedProducts}
            allProducts={allProducts}
        />
    );
}
