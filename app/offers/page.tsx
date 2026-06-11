import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { OffersPageClient } from "./OffersPageClient";

export const metadata: Metadata = {
    title: "Current Offers",
    description: "Check out our latest offers, discounts, exchange bonuses, and EMI deals.",
};

export default async function OffersPage() {
    const offers = await prisma.offer.findMany({
        where: { active: true },
        orderBy: { createdAt: "desc" },
    });

    return <OffersPageClient offers={offers} />;
}
