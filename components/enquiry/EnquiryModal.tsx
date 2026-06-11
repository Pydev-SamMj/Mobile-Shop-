"use client";

import { useState, useRef } from "react";
import { X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { submitEnquiry } from "@/app/actions/enquiry";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    product?: { id: string; name: string };
}

export function EnquiryModal({ isOpen, onClose, product }: Props) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!formRef.current) return;

        setLoading(true);
        setError(null);

        const formData = new FormData(formRef.current);

        const result = await submitEnquiry(formData);

        if (result.success && result.whatsappUrl) {
            onClose();
            formRef.current?.reset();
            window.open(result.whatsappUrl, "_blank");
        } else {
            setError(result.error || "Something went wrong. Please try again.");
        }

        setLoading(false);
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="enquiry-modal-title"
                    >
                        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
                                            <MessageCircle className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h2 id="enquiry-modal-title" className="font-semibold text-lg">
                                                Send Enquiry
                                            </h2>
                                            {product && (
                                                <p className="text-white/80 text-sm">{product.name}</p>
                                            )}
                                        </div>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="h-8 w-8 flex items-center justify-center rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
                                        aria-label="Close modal"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Form */}
                            <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-4">
                                {product && (
                                    <input type="hidden" name="productId" value={product.id} />
                                )}

                                <Input
                                    label="Your Name *"
                                    name="customerName"
                                    placeholder="Enter your full name"
                                    required
                                    autoFocus
                                />

                                <Input
                                    label="Mobile Number *"
                                    name="phoneNumber"
                                    type="tel"
                                    placeholder="10-digit mobile number"
                                    maxLength={10}
                                    required
                                />

                                <Input
                                    label="Email (Optional)"
                                    name="email"
                                    type="email"
                                    placeholder="your@email.com"
                                />

                                <Textarea
                                    label="Message (Optional)"
                                    name="message"
                                    placeholder={
                                        product
                                            ? `I'm interested in ${product.name}. Please contact me.`
                                            : "Tell us what you're looking for..."
                                    }
                                    rows={3}
                                />

                                {error && (
                                    <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                                        {error}
                                    </div>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={onClose}
                                        className="flex-1"
                                        disabled={loading}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="whatsapp"
                                        loading={loading}
                                        className="flex-1 gap-2"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        Send via WhatsApp
                                    </Button>
                                </div>

                                <p className="text-center text-xs text-gray-400 dark:text-gray-500">
                                    You&apos;ll be redirected to WhatsApp after submitting.
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
