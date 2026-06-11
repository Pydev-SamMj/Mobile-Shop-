import { z } from "zod";

export const enquirySchema = z.object({
    customerName: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name is too long"),
    phoneNumber: z
        .string()
        .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
    email: z
        .string()
        .email("Please enter a valid email")
        .optional()
        .or(z.literal("")),
    productId: z.string().optional(),
    message: z.string().max(500, "Message is too long").optional(),
});

export const contactSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name is too long"),
    mobileNumber: z
        .string()
        .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
    message: z
        .string()
        .min(10, "Message must be at least 10 characters")
        .max(500, "Message is too long"),
});

export const productSchema = z.object({
    name: z.string().min(2, "Product name is required"),
    brand: z.string().min(1, "Brand is required"),
    price: z.coerce.number().positive("Price must be positive"),
    description: z.string().optional(),
    ram: z.string().min(1, "RAM is required"),
    storage: z.string().min(1, "Storage is required"),
    stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
    imageUrl: z.string().optional(),
    images: z.string().optional(),
    colors: z.string().optional(),
    featured: z.boolean().optional(),
    latest: z.boolean().optional(),
    emi: z.boolean().optional(),
    exchange: z.boolean().optional(),
    specs: z.string().optional(),
});

export const offerSchema = z.object({
    title: z.string().min(2, "Title is required"),
    description: z.string().optional(),
    imageUrl: z.string().optional(),
    badge: z.string().optional(),
    active: z.boolean().optional(),
});

export const adminLoginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type OfferInput = z.infer<typeof offerSchema>;
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
