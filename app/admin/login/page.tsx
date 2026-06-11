import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const metadata: Metadata = {
    title: "Admin Login",
    robots: { index: false },
};

// This page is outside any admin-protected layout
export default async function AdminLoginPage() {
    const session = await getSession();
    if (session.isLoggedIn) {
        redirect("/admin/dashboard");
    }

    return <AdminLoginClient />;
}
