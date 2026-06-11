import { Metadata } from "next";
import { ContactPageClient } from "./ContactPageClient";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with us. Visit our store, call, or send a message.",
};

export default function ContactPage() {
    return <ContactPageClient />;
}
