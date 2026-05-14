// src/components/ContactSection.tsx
import React from "react";

const CONTACT_INFO = {
    phone: "(517) 851-8402",
    addressLine1: "102 N Clinton st #4",
    addressLine2: "Stockbridge, MI 49285",
    hours: [
        { label: "Monday – Thursday", value: "11:00 AM – 9:00 PM" },
        { label: "Friday", value: "11:00 AM – 10:00 PM" },
        { label: "Saturday", value: "12:00 PM - 10:00 PM" },
        { label: "Sunday", value: "2:00 PM – 9:00 PM" },
    ],
};

export default function ContactSection() {
    return (
        // Full-width wrapper that centers the whole section on the page
        <section className="w-full flex justify-center">
            {/* You can tune py values based on your navbar height */}
            <div className="w-full max-w-6xl px-4 py-12 md:py-16 text-center">
                {/* Hero / Intro (no solid background so brick shows) */}
                <div className="mx-auto max-w-3xl">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--foreground)]">
                        Come Eat at Rob&apos;s Pizza
                    </h1>
                    <p className="mt-3 text-sm text-[var(--muted)]">
                        Call to place an order, ask about today&apos;s specials, or confirm your
                        pickup time. We&apos;re happy to help.
                    </p>
                </div>

                {/* Cards */}
                <div className="mt-10 grid gap-8 md:grid-cols-3 justify-items-center">
                    {/* Phone */}
                    <div className="w-full rounded-xl border border-[var(--border)] p-6 text-center
                          bg-black/55 backdrop-blur-sm">
                        <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                            Phone
                        </h2>
                        <p className="text-sm text-[var(--muted)] mb-3">
                            Call us to place your order.
                        </p>
                        <a
                            href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, "")}`}
                            className="text-xl font-bold text-[var(--orange)]"
                        >
                            {CONTACT_INFO.phone}
                        </a>
                    </div>

                    {/* Address */}
                    <div className="w-full rounded-xl border border-[var(--border)] p-6 text-center
                          bg-black/55 backdrop-blur-sm">
                        <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                            Address
                        </h2>
                        <p className="text-sm text-[var(--muted)] mb-4">
                            Swing by for carryout or to order in person.
                        </p>

                        <p className="text-sm text-[var(--foreground)]">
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
                            className="mt-4 inline-block text-sm font-semibold text-[var(--orange)] underline"
                        >
                            View on Google Maps
                        </a>
                    </div>

                    {/* Hours */}
                    <div className="w-full rounded-xl border border-[var(--border)] p-6 text-center
                          bg-black/55 backdrop-blur-sm">
                        <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4">
                            Hours
                        </h2>
                        <ul className="space-y-3 text-sm">
                            {CONTACT_INFO.hours.map((row) => (
                                <li key={row.label} className="text-center">
                                    <div className="text-[var(--muted)]">{row.label}</div>
                                    <div className="font-semibold text-[var(--foreground)]">
                                        {row.value}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
