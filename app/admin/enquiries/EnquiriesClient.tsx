"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare, Phone, Package } from "lucide-react";
import { ENQUIRY_STATUS_COLORS, ENQUIRY_STATUS } from "@/lib/constants";
import { formatDate, generateWhatsAppUrl, generateEnquiryWhatsAppMessage } from "@/lib/utils";
import { updateEnquiryStatus } from "@/app/actions/admin";
import { SHOP_INFO } from "@/lib/constants";

interface Enquiry {
    id: string;
    customerName: string;
    phoneNumber: string;
    email: string | null;
    message: string | null;
    status: string;
    createdAt: Date;
    product: { name: string } | null;
}

interface Props {
    enquiries: Enquiry[];
    initialStatus?: string;
}

export function EnquiriesClient({ enquiries, initialStatus }: Props) {
    const router = useRouter();
    const [statusFilter, setStatusFilter] = useState(initialStatus || "");
    const [updating, setUpdating] = useState<string | null>(null);

    const filtered = statusFilter
        ? enquiries.filter((e) => e.status === statusFilter)
        : enquiries;

    async function handleStatusChange(id: string, newStatus: string) {
        setUpdating(id);
        await updateEnquiryStatus(id, newStatus);
        router.refresh();
        setUpdating(null);
    }

    function handleWhatsApp(enquiry: Enquiry) {
        const message = generateEnquiryWhatsAppMessage({
            customerName: enquiry.customerName,
            phoneNumber: enquiry.phoneNumber,
            productName: enquiry.product?.name,
            message: `Following up on your enquiry${enquiry.product ? ` for ${enquiry.product.name}` : ""}`,
        });
        window.open(generateWhatsAppUrl(enquiry.phoneNumber, message), "_blank");
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Enquiries</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">{enquiries.length} total enquiries</p>
                </div>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-6 flex-wrap">
                {[
                    { label: "All", value: "" },
                    { label: "New", value: "NEW" },
                    { label: "Contacted", value: "CONTACTED" },
                    { label: "Closed", value: "CLOSED" },
                ].map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => setStatusFilter(tab.value)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${statusFilter === tab.value
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                            }`}
                    >
                        {tab.label}
                        {tab.value
                            ? ` (${enquiries.filter((e) => e.status === tab.value).length})`
                            : ` (${enquiries.length})`}
                    </button>
                ))}
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <MessageSquare className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-500 dark:text-gray-400">No enquiries found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100 dark:border-gray-800">
                                    {["Customer", "Phone", "Product", "Message", "Status", "Date", "Action"].map((h) => (
                                        <th
                                            key={h}
                                            className="text-left py-4 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                        >
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                                {filtered.map((enquiry) => (
                                    <tr key={enquiry.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                                    {enquiry.customerName[0]}
                                                </div>
                                                <p className="text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap">
                                                    {enquiry.customerName}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <a
                                                href={`tel:${enquiry.phoneNumber}`}
                                                className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 whitespace-nowrap"
                                            >
                                                <Phone className="h-3.5 w-3.5" />
                                                {enquiry.phoneNumber}
                                            </a>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-1.5">
                                                <Package className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                                                <span className="text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                                                    {enquiry.product?.name || "General"}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 max-w-[200px]">
                                            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                                {enquiry.message || "-"}
                                            </p>
                                        </td>
                                        <td className="py-4 px-4">
                                            <select
                                                value={enquiry.status}
                                                onChange={(e) => handleStatusChange(enquiry.id, e.target.value)}
                                                disabled={updating === enquiry.id}
                                                className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer disabled:opacity-50 ${ENQUIRY_STATUS_COLORS[
                                                    enquiry.status as keyof typeof ENQUIRY_STATUS_COLORS
                                                    ]
                                                    }`}
                                            >
                                                {Object.values(ENQUIRY_STATUS).map((s) => (
                                                    <option key={s} value={s}>
                                                        {s}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="py-4 px-4 whitespace-nowrap">
                                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                                {formatDate(enquiry.createdAt)}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <button
                                                onClick={() => handleWhatsApp(enquiry)}
                                                className="text-xs bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors font-medium whitespace-nowrap"
                                            >
                                                WhatsApp
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
