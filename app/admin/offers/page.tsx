import { prisma } from "@/lib/prisma";
import { OffersAdminClient } from "./OffersAdminClient";

export default async function AdminOffersPage() {
    const offers = await prisma.offer.findMany({
        orderBy: { createdAt: "desc" },
    });

    return <OffersAdminClient offers={offers} />;
}
