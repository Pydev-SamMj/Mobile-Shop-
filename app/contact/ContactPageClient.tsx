"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { submitContact } from "@/app/actions/contact";
import { SHOP_INFO } from "@/lib/constants";

export function ContactPageClient() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!formRef.current) return;

        setLoading(true);
        setError(null);

        const result = await submitContact(new FormData(formRef.current));

        if (result.success) {
            setSuccess(true);
            formRef.current.reset();
        } else {
            setError(result.error || "Something went wrong. Please try again.");
        }

        setLoading(false);
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Hero */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 py-20 px-4">
                <div className="container mx-auto max-w-7xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Contact Us</h1>
                        <p className="text-white/70 max-w-lg mx-auto">
                            We&apos;re here to help. Reach out via any channel below.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left: Store info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                Get In Touch
                            </h2>
                        </div>

                        {[
                            {
                                Icon: MapPin,
                                label: "Visit Us",
                                value: SHOP_INFO.address,
                                color: "blue",
                                href: `https://maps.google.com/?q=${encodeURIComponent(SHOP_INFO.address)}`,
                            },
                            {
                                Icon: Phone,
                                label: "Call Us",
                                value: SHOP_INFO.phone,
                                color: "green",
                                href: `tel:${SHOP_INFO.phone}`,
                            },
                            {
                                Icon: Mail,
                                label: "Email Us",
                                value: SHOP_INFO.email,
                                color: "purple",
                                href: `mailto:${SHOP_INFO.email}`,
                            },
                            {
                                Icon: Clock,
                                label: "Store Hours",
                                value: SHOP_INFO.hours,
                                color: "yellow",
                                href: null,
                            },
                        ].map(({ Icon, label, value, color, href }) => (
                            <div
                                key={label}
                                className="flex items-start gap-4 p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"
                            >
                                <div className={`h-11 w-11 rounded-xl bg-${color}-50 dark:bg-${color}-900/30 flex items-center justify-center flex-shrink-0`}>
                                    <Icon className={`h-5 w-5 text-${color}-600 dark:text-${color}-400`} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
                                    {href ? (
                                        <a
                                            href={href}
                                            target={href.startsWith("http") ? "_blank" : undefined}
                                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                                            className="text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        >
                                            {value}
                                        </a>
                                    ) : (
                                        <p className="text-gray-900 dark:text-white font-medium">{value}</p>
                                    )}
                                </div>
                            </div>
                        ))}

                        <a
                            href={`https://wa.me/${SHOP_INFO.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button variant="whatsapp" size="lg" className="w-full gap-2">
                                <MessageCircle className="h-5 w-5" />
                                Chat on WhatsApp
                            </Button>
                        </a>
                    </motion.div>

                    {/* Right: Contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                                Send us a Message
                            </h2>

                            {success ? (
                                <div className="py-12 text-center">
                                    <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                        Message Sent!
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 mb-6">
                                        Thank you for reaching out. We&apos;ll get back to you soon.
                                    </p>
                                    <Button onClick={() => setSuccess(false)} variant="outline">
                                        Send another message
                                    </Button>
                                </div>
                            ) : (
                                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                                    <Input
                                        label="Your Name *"
                                        name="name"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                    <Input
                                        label="Mobile Number *"
                                        name="mobileNumber"
                                        type="tel"
                                        placeholder="10-digit mobile number"
                                        maxLength={10}
                                        required
                                    />
                                    <Textarea
                                        label="Message *"
                                        name="message"
                                        placeholder="What would you like to know?"
                                        rows={5}
                                        required
                                    />

                                    {error && (
                                        <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                                            {error}
                                        </div>
                                    )}

                                    <Button
                                        type="submit"
                                        loading={loading}
                                        size="lg"
                                        className="w-full gap-2"
                                    >
                                        <Send className="h-4 w-4" />
                                        Send Message
                                    </Button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
