"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { adminLoginSchema, productSchema, offerSchema } from "@/lib/validations";
import bcrypt from "bcryptjs";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

// Auth Actions
export async function adminLogin(formData: FormData) {
    const raw = {
        username: formData.get("username") as string,
        password: formData.get("password") as string,
    };

    const result = adminLoginSchema.safeParse(raw);
    if (!result.success) {
        return { success: false, error: "Invalid credentials" };
    }

    const admin = await prisma.admin.findUnique({
        where: { username: result.data.username },
    });

    if (!admin) {
        return { success: false, error: "Invalid username or password" };
    }

    const passwordMatch = await bcrypt.compare(result.data.password, admin.password);
    if (!passwordMatch) {
        return { success: false, error: "Invalid username or password" };
    }

    const session = await getSession();
    session.adminId = admin.id;
    session.isLoggedIn = true;
    await session.save();

    return { success: true };
}

export async function adminLogout() {
    const session = await getSession();
    session.destroy();
    return { success: true };
}

// Product Actions
export async function createProduct(formData: FormData) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    const raw = {
        name: formData.get("name") as string,
        brand: formData.get("brand") as string,
        price: formData.get("price") as string,
        description: formData.get("description") as string,
        ram: formData.get("ram") as string,
        storage: formData.get("storage") as string,
        stock: formData.get("stock") as string,
        imageUrl: formData.get("imageUrl") as string,
        images: formData.get("images") as string,
        colors: formData.get("colors") as string,
        featured: formData.get("featured") === "true",
        latest: formData.get("latest") === "true",
        emi: formData.get("emi") === "true",
        exchange: formData.get("exchange") === "true",
        specs: formData.get("specs") as string,
    };

    const result = productSchema.safeParse(raw);
    if (!result.success) {
        return { success: false, error: result.error.errors[0].message };
    }

    const slug = slugify(result.data.name);

    await prisma.product.create({
        data: {
            ...result.data,
            slug,
            images: result.data.images || "[]",
            colors: result.data.colors || "[]",
            specs: result.data.specs || "{}",
        },
    });

    revalidatePath("/catalog");
    revalidatePath("/admin/products");
    return { success: true };
}

export async function updateProduct(id: string, formData: FormData) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    const raw = {
        name: formData.get("name") as string,
        brand: formData.get("brand") as string,
        price: formData.get("price") as string,
        description: formData.get("description") as string,
        ram: formData.get("ram") as string,
        storage: formData.get("storage") as string,
        stock: formData.get("stock") as string,
        imageUrl: formData.get("imageUrl") as string,
        images: formData.get("images") as string,
        colors: formData.get("colors") as string,
        featured: formData.get("featured") === "true",
        latest: formData.get("latest") === "true",
        emi: formData.get("emi") === "true",
        exchange: formData.get("exchange") === "true",
        specs: formData.get("specs") as string,
    };

    const result = productSchema.safeParse(raw);
    if (!result.success) {
        return { success: false, error: result.error.errors[0].message };
    }

    await prisma.product.update({
        where: { id },
        data: result.data,
    });

    revalidatePath("/catalog");
    revalidatePath("/admin/products");
    return { success: true };
}

export async function deleteProduct(id: string) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    await prisma.product.delete({ where: { id } });

    revalidatePath("/catalog");
    revalidatePath("/admin/products");
    return { success: true };
}

// Enquiry Actions
export async function updateEnquiryStatus(id: string, status: string) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    await prisma.enquiry.update({
        where: { id },
        data: { status },
    });

    revalidatePath("/admin/enquiries");
    return { success: true };
}

// Offer Actions
export async function createOffer(formData: FormData) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    const raw = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        imageUrl: formData.get("imageUrl") as string,
        badge: formData.get("badge") as string,
        active: formData.get("active") === "true",
    };

    const result = offerSchema.safeParse(raw);
    if (!result.success) {
        return { success: false, error: result.error.errors[0].message };
    }

    await prisma.offer.create({ data: result.data });

    revalidatePath("/offers");
    revalidatePath("/admin/offers");
    return { success: true };
}

export async function updateOffer(id: string, formData: FormData) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    const raw = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        imageUrl: formData.get("imageUrl") as string,
        badge: formData.get("badge") as string,
        active: formData.get("active") === "true",
    };

    const result = offerSchema.safeParse(raw);
    if (!result.success) {
        return { success: false, error: result.error.errors[0].message };
    }

    await prisma.offer.update({ where: { id }, data: result.data });

    revalidatePath("/offers");
    revalidatePath("/admin/offers");
    return { success: true };
}

export async function deleteOffer(id: string) {
    const session = await getSession();
    if (!session.isLoggedIn) return { success: false, error: "Unauthorized" };

    await prisma.offer.delete({ where: { id } });

    revalidatePath("/offers");
    revalidatePath("/admin/offers");
    return { success: true };
}
