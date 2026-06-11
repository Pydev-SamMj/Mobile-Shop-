import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "@/components/ui/Toaster";
import { PublicLayoutWrapper } from "@/components/layout/PublicLayoutWrapper";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: `${process.env.NEXT_PUBLIC_SHOP_NAME || "MobileZone"} - Premium Mobile Store`,
        template: `%s | ${process.env.NEXT_PUBLIC_SHOP_NAME || "MobileZone"}`,
    },
    description:
        "Browse the latest smartphones from Samsung, Apple, OnePlus, Xiaomi and more. Visit our showroom for the best deals, EMI options, and exchange offers.",
    keywords: [
        "mobile shop",
        "smartphone store",
        "buy mobile",
        "Samsung",
        "Apple iPhone",
        "OnePlus",
        "Redmi",
        "EMI offer",
        "mobile exchange",
        "Muzaffarpur",
        "Bihar",
    ],
    openGraph: {
        type: "website",
        locale: "en_IN",
        siteName: process.env.NEXT_PUBLIC_SHOP_NAME || "MobileZone",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans antialiased`}>
                <ThemeProvider>
                    <PublicLayoutWrapper>{children}</PublicLayoutWrapper>
                    <Toaster />
                </ThemeProvider>
            </body>
        </html>
    );
}
