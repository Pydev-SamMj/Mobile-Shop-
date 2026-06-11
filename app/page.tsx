import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { FeaturedPhones } from "@/components/home/FeaturedPhones";
import { LatestArrivals } from "@/components/home/LatestArrivals";
import { OffersSection } from "@/components/home/OffersSection";
import { EMISection } from "@/components/home/EMISection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { StoreInfoSection } from "@/components/home/StoreInfoSection";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";

export const metadata: Metadata = {
    title: "Home - Premium Mobile Store",
    description:
        "Browse the latest smartphones. Best deals on Samsung, Apple, OnePlus, Redmi. EMI available, exchange offers.",
};

export default async function HomePage() {
    const [featuredProducts, latestProducts, activeOffers, testimonials] =
        await Promise.all([
            prisma.product.findMany({
                where: { featured: true, stock: { gt: 0 } },
                take: 6,
                orderBy: { createdAt: "desc" },
            }),
            prisma.product.findMany({
                where: { latest: true, stock: { gt: 0 } },
                take: 8,
                orderBy: { createdAt: "desc" },
            }),
            prisma.offer.findMany({
                where: { active: true },
                take: 4,
                orderBy: { createdAt: "desc" },
            }),
            prisma.testimonial.findMany({
                where: { active: true },
                take: 6,
                orderBy: { createdAt: "desc" },
            }),
        ]);

    return (
        <div className="overflow-hidden">
            <HeroSection />
            <BrandsSection />
            <FeaturedPhones products={featuredProducts} />
            <LatestArrivals products={latestProducts} />
            <OffersSection offers={activeOffers} />
            <EMISection />
            <TestimonialsSection testimonials={testimonials} />
            <StoreInfoSection />
            <WhatsAppCTA />
        </div>
    );
}
