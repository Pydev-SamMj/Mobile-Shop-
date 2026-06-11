export const BRANDS = [
    { name: "Samsung", logo: "/images/brands/samsung.png", color: "#1428A0" },
    { name: "Apple", logo: "/images/brands/apple.png", color: "#555555" },
    { name: "OnePlus", logo: "/images/brands/oneplus.png", color: "#F5010C" },
    { name: "Xiaomi", logo: "/images/brands/xiaomi.png", color: "#FF6900" },
    { name: "Vivo", logo: "/images/brands/vivo.png", color: "#415FFF" },
    { name: "Realme", logo: "/images/brands/realme.png", color: "#FFD700" },
    { name: "Oppo", logo: "/images/brands/oppo.png", color: "#1D8348" },
    { name: "Motorola", logo: "/images/brands/motorola.png", color: "#E1000F" },
];

export const PRICE_RANGES = [
    { label: "Under ₹10,000", min: 0, max: 10000 },
    { label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
    { label: "₹20,000 - ₹30,000", min: 20000, max: 30000 },
    { label: "₹30,000 - ₹50,000", min: 30000, max: 50000 },
    { label: "Above ₹50,000", min: 50000, max: Infinity },
];

export const EMI_OPTIONS = [
    { months: 3, label: "3 Months" },
    { months: 6, label: "6 Months" },
    { months: 9, label: "9 Months" },
    { months: 12, label: "12 Months" },
];

export const ENQUIRY_STATUS = {
    NEW: "NEW",
    CONTACTED: "CONTACTED",
    CLOSED: "CLOSED",
} as const;

export const ENQUIRY_STATUS_COLORS = {
    NEW: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    CONTACTED:
        "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    CLOSED: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export const SHOP_INFO = {
    name: process.env.NEXT_PUBLIC_SHOP_NAME || "MobileZone",
    address:
        process.env.NEXT_PUBLIC_SHOP_ADDRESS ||
        "Main Market, Station Road, Muzaffarpur, Bihar - 842001",
    phone: process.env.NEXT_PUBLIC_SHOP_PHONE || "+91 98765 43210",
    email: process.env.NEXT_PUBLIC_SHOP_EMAIL || "contact@mobilezone.in",
    whatsapp: process.env.NEXT_PUBLIC_SHOP_WHATSAPP || "919876543210",
    hours:
        process.env.NEXT_PUBLIC_SHOP_HOURS || "Mon-Sat: 10AM - 8PM, Sun: 11AM - 6PM",
};
