// src/components/ContactSection.tsx

import Image from "next/image";

const CONTACT_INFO = {
    phone: "(517) 851-8402",
    addressLine1: "102 N Clinton st #4",
    addressLine2: "Stockbridge, MI 49285",
    // Simple hours block – customize as needed
    hours: [
        { label: "Monday – Thursday", value: "11:00 AM – 9:00 PM" },
        { label: "Friday", value: "11:00 AM – 10:00 PM" },
        { label: "Saturday", value: "12:00 PM - 10:00 PM" },
        { label: "Sunday", value: "2:00 PM – 9:00 PM" },
    ],
};

export default function ContactSection() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                <div className="grid md:grid-cols-[3fr,2fr] gap-0">

                    {/* Image side */}
                    <div className="relative h-56 md:h-full">
                        <img
                            src="/images/contact-hero.png" // ← update to match your actual image
                            alt="Fresh pizza from Rob's Pizza"
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>
                    {/* Text side */}
                    <div className="p-8 flex flex-col justify-center space-y-4">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--foreground)]">
                            Come Eat at Rob&apos;s Pizza
                        </h1>
                        <p className="text-sm text-[var(--muted)] max-w-md">
                            Call to place an order, ask about today&apos;s specials, or
                            confirm your pickup time. We&apos;re happy to help.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact details */}
            <section className="grid md:grid-cols-3 gap-8">
                {/* Phone */}
                <div className="rounded-xl border border-[var(--border)] p-5 bg-[var(--card)]">
                    <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                        Phone
                    </h2>
                    <p className="text-sm text-[var(--muted)] mb-1">
                        Call us to place your order or ask a question.
                    </p>
                    <a
                        href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, "")}`}
                        className="text-xl font-bold text-[var(--orange)]"
                    >
                        {CONTACT_INFO.phone}
                    </a>
                </div>

                {/* Address */}
                <div className="rounded-xl border border-[var(--border)] p-5 bg-[var(--card)]">
                    <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                        Address
                    </h2>
                    <p className="text-sm text-[var(--muted)] mb-3">
                        Swing by for carryout or to order in person.
                    </p>
                    <p className="text-sm">
                        {CONTACT_INFO.addressLine1}
                        <br />
                        {CONTACT_INFO.addressLine2}
                    </p>
                    <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${CONTACT_INFO.addressLine1}, ${CONTACT_INFO.addressLine2}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block text-xs text-[var(--orange)] underline"
                    >
                        View on Google Maps
                    </a>
                </div>

                {/* Hours */}
                <div className="rounded-xl border border-[var(--border)] p-5 bg-[var(--card)]">
                    <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                        Hours
                    </h2>
                    <ul className="space-y-1 text-sm">
                        {CONTACT_INFO.hours.map((row) => (
                            <li key={row.label} className="flex justify-between gap-3">
                                <span className="text-[var(--muted)]">{row.label}</span>
                                <span className="font-medium">{row.value}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
