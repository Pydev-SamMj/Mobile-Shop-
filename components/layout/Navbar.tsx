"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Menu, X, Sun, Moon, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { SHOP_INFO } from "@/lib/constants";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/catalog", label: "Mobiles" },
    { href: "/offers", label: "Offers" },
    { href: "/compare", label: "Compare" },
    { href: "/contact", label: "Contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const { resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const isAdmin = pathname.startsWith("/admin");
    if (isAdmin) return null;

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300",
                scrolled
                    ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800"
                    : "bg-transparent"
            )}
        >
            <nav className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-md group-hover:shadow-blue-500/25 transition-shadow">
                            <Smartphone className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <span className="font-bold text-lg text-gray-900 dark:text-white leading-none">
                                {SHOP_INFO.name}
                            </span>
                            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-none">
                                Premium Mobile Store
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                                    pathname === link.href
                                        ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                            className="h-9 w-9 flex items-center justify-center rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {resolvedTheme === "dark" ? (
                                <Sun className="h-4 w-4" />
                            ) : (
                                <Moon className="h-4 w-4" />
                            )}
                        </button>

                        <a
                            href={`https://wa.me/${SHOP_INFO.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden sm:flex"
                        >
                            <Button variant="whatsapp" size="sm" className="gap-1.5">
                                <MessageCircle className="h-4 w-4" />
                                WhatsApp
                            </Button>
                        </a>

                        {/* Mobile menu toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden h-9 w-9 flex items-center justify-center rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950"
                    >
                        <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                                        pathname === link.href
                                            ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <a
                                href={`https://wa.me/${SHOP_INFO.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2"
                            >
                                <Button variant="whatsapp" className="w-full gap-2">
                                    <MessageCircle className="h-4 w-4" />
                                    Chat on WhatsApp
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
