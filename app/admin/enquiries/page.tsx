import { prisma } from "@/lib/prisma";
import { EnquiriesClient } from "./EnquiriesClient";

interface SearchParams {
    status?: string;
}

export default async function AdminEnquiriesPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const params = await searchParams;

    const where = params.status ? { status: params.status } : {};

    const enquiries = await prisma.enquiry.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: { product: { select: { name: true } } },
    });

    return <EnquiriesClient enquiries={enquiries} initialStatus={params.status} />;
}
