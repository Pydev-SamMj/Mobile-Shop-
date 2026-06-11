import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
}

export function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(date));
}

export function generateWhatsAppUrl(phone: string, message: string): string {
    const encodedMessage = encodeURIComponent(message);
    const cleanPhone = phone.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function generateEnquiryWhatsAppMessage(data: {
    customerName: string;
    phoneNumber: string;
    productName?: string;
    message?: string;
}): string {
    const lines = [
        "Hello,",
        "",
        `Customer Name : ${data.customerName}`,
        `Phone Number : ${data.phoneNumber}`,
    ];

    if (data.productName) {
        lines.push(`Product : ${data.productName}`);
    }

    lines.push(
        `Message : ${data.message?.trim() || `I'm interested in ${data.productName || "your products"}`}`
    );

    return lines.join("\n");
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function calculateEMI(principal: number, months: number = 12): number {
    // Simple 0% EMI calculation
    return Math.ceil(principal / months);
}
