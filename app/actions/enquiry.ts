"use server";

import { prisma } from "@/lib/prisma";
import { enquirySchema } from "@/lib/validations";
import { generateEnquiryWhatsAppMessage, generateWhatsAppUrl } from "@/lib/utils";
import { SHOP_INFO } from "@/lib/constants";

export type EnquiryActionResult = {
    success: boolean;
    error?: string;
    whatsappUrl?: string;
};

export async function submitEnquiry(
    formData: FormData
): Promise<EnquiryActionResult> {
    const raw = {
        customerName: formData.get("customerName") as string,
        phoneNumber: formData.get("phoneNumber") as string,
        email: (formData.get("email") as string) || undefined,
        productId: (formData.get("productId") as string) || undefined,
        message: (formData.get("message") as string) || undefined,
    };

    const result = enquirySchema.safeParse(raw);

    if (!result.success) {
        const firstError = result.error.errors[0];
        return { success: false, error: firstError.message };
    }

    const { customerName, phoneNumber, email, productId, message } = result.data;

    let productName: string | undefined;

    if (productId) {
        const product = await prisma.product.findUnique({
            where: { id: productId },
            select: { name: true },
        });
        productName = product?.name;
    }

    await prisma.enquiry.create({
        data: {
            customerName,
            phoneNumber,
            email: email || null,
            productId: productId || null,
            message: message || null,
            status: "NEW",
        },
    });

    const whatsappMessage = generateEnquiryWhatsAppMessage({
        customerName,
        phoneNumber,
        productName,
        message,
    });

    const whatsappUrl = generateWhatsAppUrl(SHOP_INFO.whatsapp, whatsappMessage);

    return { success: true, whatsappUrl };
}
