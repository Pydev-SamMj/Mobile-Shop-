import { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductDetailClient } from "./ProductDetailClient";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = await prisma.product.findUnique({ where: { slug } });
    if (!product) return { title: "Product Not Found" };

    return {
        title: `${product.name} - ${product.brand}`,
        description: product.description || `Buy ${product.name} at the best price. RAM: ${product.ram}, Storage: ${product.storage}`,
    };
}

export default async function ProductDetailPage({ params }: Props) {
    const { slug } = await params;

    const product = await prisma.product.findUnique({
        where: { slug },
    });

    if (!product) notFound();

    // Fetch related products
    const relatedProducts = await prisma.product.findMany({
        where: {
            brand: product.brand,
            id: { not: product.id },
        },
        take: 4,
    });

    return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
