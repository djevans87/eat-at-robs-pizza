"use client";
import { useCart } from "@/context/CartContext";
import {MenuItem} from "@/lib/menu";
import { formatMoney } from "@/lib/currency";


type MenuGridProps = {
    items: MenuItem[];
};
export default function MenuGrid({items}: MenuGridProps) {
    const { addItem } = useCart();

    return (
        <div className="grid md:grid-cols-2 gap-4">
            {items.map((item) => (
                <div key={item.id} className="border rounded-xl p-4 flex justify-between">
                    <div>
                        <div className="font-semibold">{item.name}</div>
                        {item.desc && <p className="text-xs text-[var(--muted)]">{item.desc}</p>}
                    </div>
                    <div className="flex flex-col items-end gap-2">
            <span className="text-sm font-semibold text-[var(--orange)]">
              {formatMoney(item.price)}
            </span>
                        <button
                            onClick={() => addItem(item)}
                            className="text-xs px-3 py-1 rounded-full border border-[var(--orange)] text-[var(--orange)] hover:bg-[var(--orange)] hover:text-black transition"
                        >
                            Add
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
