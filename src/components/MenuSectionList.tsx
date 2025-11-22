// src/components/MenuSectionList.tsx
"use client";

import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/lib/menu";
import { formatMoney } from "@/lib/currency";

type Props = {
    items: MenuItem[];
};

export default function MenuSectionList({ items }: Props) {
    const { addItem } = useCart();

    if (!items.length) return null;

    return (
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
    );
}
