"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit, Trash2, Tag, X } from "lucide-react";
import { Offer } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { AnimatePresence, motion } from "framer-motion";
import { deleteOffer, createOffer, updateOffer } from "@/app/actions/admin";
import { formatDate } from "@/lib/utils";

interface Props {
    offers: Offer[];
}

function OfferModal({
    isOpen,
    onClose,
    offer,
    onSuccess,
}: {
    isOpen: boolean;
    onClose: () => void;
    offer: Offer | null;
    onSuccess: () => void;
}) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!formRef.current) return;
        setLoading(true);
        setError(null);
        const formData = new FormData(formRef.current);
        const result = offer
            ? await updateOffer(offer.id, formData)
            : await createOffer(formData);
        if (result.success) {
            onSuccess();
        } else {
            setError(result.error || "Error saving offer");
        }
        setLoading(false);
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/50"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg">
                            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    {offer ? "Edit Offer" : "Add New Offer"}
                                </h2>
                                <button onClick={onClose} className="h-8 w-8 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-4">
                                <Input label="Title *" name="title" defaultValue={offer?.title} required />
                                <Textarea label="Description" name="description" defaultValue={offer?.description || ""} />
                                <Input label="Badge (e.g. Festival Special)" name="badge" defaultValue={offer?.badge || ""} />
                                <Input label="Image URL" name="imageUrl" defaultValue={offer?.imageUrl || ""} />
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="active"
                                        value="true"
                                        defaultChecked={offer?.active ?? true}
                                        className="rounded border-gray-300"
                                    />
                                    <span className="text-sm text-gray-700 dark:text-gray-300">Active</span>
                                </label>
                                {error && (
                                    <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
                                )}
                                <div className="flex gap-3 pt-2">
                                    <Button type="button" variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
                                    <Button type="submit" loading={loading} className="flex-1">
                                        {offer ? "Update" : "Create"} Offer
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

export function OffersAdminClient({ offers: initialOffers }: Props) {
    const router = useRouter();
    const [offers, setOffers] = useState(initialOffers);
    const [modalOpen, setModalOpen] = useState(false);
    const [editOffer, setEditOffer] = useState<Offer | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    async function handleDelete(id: string) {
        if (!confirm("Delete this offer?")) return;
        setDeletingId(id);
        await deleteOffer(id);
        setOffers((prev) => prev.filter((o) => o.id !== id));
        setDeletingId(null);
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Offers</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">{offers.length} offers</p>
                </div>
                <Button onClick={() => { setEditOffer(null); setModalOpen(true); }} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Offer
                </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {offers.length === 0 ? (
                    <div className="col-span-full py-16 text-center">
                        <Tag className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-500 dark:text-gray-400">No offers yet. Create one!</p>
                    </div>
                ) : (
                    offers.map((offer) => (
                        <div
                            key={offer.id}
                            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                                    <Tag className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => { setEditOffer(offer); setModalOpen(true); }}
                                        className="h-8 w-8 flex items-center justify-center rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-500 hover:text-blue-600 transition-colors"
                                    >
                                        <Edit className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(offer.id)}
                                        disabled={deletingId === offer.id}
                                        className="h-8 w-8 flex items-center justify-center rounded-xl hover:bg-red-50 dark:hover:bg-red-900/30 text-gray-500 hover:text-red-600 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{offer.title}</h3>
                            {offer.description && (
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{offer.description}</p>
                            )}
                            <div className="flex items-center justify-between">
                                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${offer.active
                                        ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                                    }`}>
                                    {offer.active ? "Active" : "Inactive"}
                                </span>
                                <span className="text-xs text-gray-400">{formatDate(offer.createdAt)}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <OfferModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                offer={editOffer}
                onSuccess={() => { setModalOpen(false); router.refresh(); }}
            />
        </div>
    );
}
