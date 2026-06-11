import Link from "next/link";
import { Smartphone, MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook } from "lucide-react";
import { SHOP_INFO } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-300 mt-20">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600">
                                <Smartphone className="h-5 w-5 text-white" />
                            </div>
                            <span className="font-bold text-xl text-white">{SHOP_INFO.name}</span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed mb-6">
                            Your trusted destination for the latest smartphones. Premium service, genuine products, best prices.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href={`https://wa.me/${SHOP_INFO.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="h-9 w-9 flex items-center justify-center rounded-xl bg-green-600 hover:bg-green-500 transition-colors"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle className="h-4 w-4 text-white" />
                            </a>
                            <a
                                href="#"
                                className="h-9 w-9 flex items-center justify-center rounded-xl bg-pink-600 hover:bg-pink-500 transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="h-4 w-4 text-white" />
                            </a>
                            <a
                                href="#"
                                className="h-9 w-9 flex items-center justify-center rounded-xl bg-blue-700 hover:bg-blue-600 transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="h-4 w-4 text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2.5">
                            {[
                                { href: "/", label: "Home" },
                                { href: "/catalog", label: "Mobile Catalog" },
                                { href: "/offers", label: "Current Offers" },
                                { href: "/compare", label: "Compare Mobiles" },
                                { href: "/contact", label: "Contact Us" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Brands */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Brands We Carry</h3>
                        <ul className="space-y-2.5">
                            {["Samsung", "Apple", "OnePlus", "Xiaomi / Redmi", "Vivo", "Realme", "Oppo", "Motorola"].map(
                                (brand) => (
                                    <li key={brand}>
                                        <Link
                                            href={`/catalog?brand=${brand.split(" ")[0]}`}
                                            className="text-sm text-gray-400 hover:text-white transition-colors"
                                        >
                                            {brand}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Store Info */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Store Info</h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <MapPin className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                                <p className="text-sm text-gray-400">{SHOP_INFO.address}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                                <a
                                    href={`tel:${SHOP_INFO.phone}`}
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    {SHOP_INFO.phone}
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                                <a
                                    href={`mailto:${SHOP_INFO.email}`}
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    {SHOP_INFO.email}
                                </a>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                                <p className="text-sm text-gray-400">{SHOP_INFO.hours}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-800">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-gray-500">
                            © {new Date().getFullYear()} {SHOP_INFO.name}. All rights reserved.
                        </p>
                        <p className="text-xs text-gray-500">
                            Made with ❤️ for local businesses
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
