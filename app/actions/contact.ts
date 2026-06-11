"use server";

import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";

export type ContactActionResult = {
    success: boolean;
    error?: string;
};

export async function submitContact(
    formData: FormData
): Promise<ContactActionResult> {
    const raw = {
        name: formData.get("name") as string,
        mobileNumber: formData.get("mobileNumber") as string,
        message: formData.get("message") as string,
    };

    const result = contactSchema.safeParse(raw);

    if (!result.success) {
        const firstError = result.error.errors[0];
        return { success: false, error: firstError.message };
    }

    await prisma.contact.create({
        data: result.data,
    });

    return { success: true };
}
