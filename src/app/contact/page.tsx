// src/app/contact/page.tsx
import ContactSection from "@/components/ContactSection";

export const metadata = {
    title: "Contact | Rob's Pizza",
    description:
        "Contact Rob's Pizza by phone, view our location, and check our store hours.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[var(--background)]">
            <ContactSection />
        </main>
    );
}
