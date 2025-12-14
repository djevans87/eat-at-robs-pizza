// src/components/MenuSectionList.tsx
"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/lib/menu";
import { formatMoney } from "@/lib/currency";

type Props = {
    title: string;
    items: MenuItem[];
    imageSrc?: string;
    imageAlt?: string;
};

export default function MenuSectionList({ title, items, imageSrc, imageAlt }: Props) {
    const { addItem } = useCart();
    const [isOpen, setIsOpen] = useState(false);

    if (!items.length) return null;

    return (
        <section className="scroll-mt-28">
            {/* Header / Toggle row */}
            <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                className="w-full flex items-center justify-between mb-2 border-b border-[var(--border)] pb-2"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] text-left">
                    {title}
                </h2>
                <span className="text-sm text-[var(--muted)]">
          {isOpen ? "▲" : "▼"}
        </span>
            </button>
            {/* When closed: show image */}
            {!isOpen && imageSrc && (
                <div className="mb-4">
                    <img
                        src={imageSrc}
                        alt={imageAlt ?? title}
                        className="w-full max-h-48 object-cover rounded-xl border border-[var(--border)]"
                    />
                </div>
            )}

            {/* Collapsible content */}
            {isOpen && (
                <ul className="divide-y divide-[var(--border)]">
                    {items.map((item) => (
                        <li
                            key={item.id}
                            className="flex items-start justify-between gap-4 py-2"
                        >
                            <div>
                                <div className="font-semibold text-[var(--foreground)]">
                                    {item.name}
                                </div>
                                {item.desc && (
                                    <p className="text-xs text-[var(--muted)] max-w-xl">
                                        {item.desc}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-col items-end gap-1 whitespace-nowrap">
                                <div className="text-sm font-semibold text-[var(--orange)]">
                                    {formatMoney(item.price)}
                                </div>
                                <button
                                    onClick={() => addItem(item)}
                                    className="text-[10px] px-2 py-1 rounded-full border border-[var(--orange)] text-[var(--orange)] hover:bg-[var(--orange)] hover:text-black transition"
                                >
                                    Add
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
