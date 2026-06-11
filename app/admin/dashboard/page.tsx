import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { ENQUIRY_STATUS_COLORS } from "@/lib/constants";
import Link from "next/link";
import { Smartphone, MessageSquare, Tag, Bell, ArrowRight } from "lucide-react";

export default async function AdminDashboard() {
    const [totalProducts, totalEnquiries, newEnquiries, activeOffers, recentEnquiries] =
        await Promise.all([
            prisma.product.count(),
            prisma.enquiry.count(),
            prisma.enquiry.count({ where: { status: "NEW" } }),
            prisma.offer.count({ where: { active: true } }),
            prisma.enquiry.findMany({
                take: 5,
                orderBy: { createdAt: "desc" },
                include: { product: { select: { name: true } } },
            }),
        ]);

    const stats = [
        {
            label: "Total Products",
            value: totalProducts,
            icon: Smartphone,
            href: "/admin/products",
            bg: "bg-blue-50 dark:bg-blue-900/30",
            text: "text-blue-600 dark:text-blue-400",
        },
        {
            label: "Total Enquiries",
            value: totalEnquiries,
            icon: MessageSquare,
            href: "/admin/enquiries",
            bg: "bg-violet-50 dark:bg-violet-900/30",
            text: "text-violet-600 dark:text-violet-400",
        },
        {
            label: "New Enquiries",
            value: newEnquiries,
            icon: Bell,
            href: "/admin/enquiries?status=NEW",
            bg: "bg-orange-50 dark:bg-orange-900/30",
            text: "text-orange-600 dark:text-orange-400",
        },
        {
            label: "Active Offers",
            value: activeOffers,
            icon: Tag,
            href: "/admin/offers",
            bg: "bg-green-50 dark:bg-green-900/30",
            text: "text-green-600 dark:text-green-400",
        },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Welcome back! Here&apos;s what&apos;s happening.
                </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {stats.map((stat) => (
                    <Link
                        key={stat.label}
                        href={stat.href}
                        className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                        <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg} mb-3`}>
                            <stat.icon className={`h-5 w-5 ${stat.text}`} />
                        </div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                    </Link>
                ))}
            </div>

            {/* Recent enquiries */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                    <h2 className="font-semibold text-gray-900 dark:text-white">Recent Enquiries</h2>
                    <Link
                        href="/admin/enquiries"
                        className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1"
                    >
                        View all <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                {recentEnquiries.length === 0 ? (
                    <div className="p-12 text-center">
                        <MessageSquare className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500 dark:text-gray-400">No enquiries yet</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-50 dark:divide-gray-800">
                        {recentEnquiries.map((enquiry) => (
                            <div
                                key={enquiry.id}
                                className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                            >
                                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                                    {enquiry.customerName[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                        {enquiry.customerName}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                        {enquiry.product?.name || "General Enquiry"} • {enquiry.phoneNumber}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 flex-shrink-0">
                                    <span
                                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${ENQUIRY_STATUS_COLORS[
                                            enquiry.status as keyof typeof ENQUIRY_STATUS_COLORS
                                            ]
                                            }`}
                                    >
                                        {enquiry.status}
                                    </span>
                                    <span className="text-xs text-gray-400 hidden sm:block">
                                        {formatDate(enquiry.createdAt)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
