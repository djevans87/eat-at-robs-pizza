// src/components/SpecialtyGrid.tsx
"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import {
    SPECIALTY_PIZZAS,
    SPECIALTY_PRICES,
    SPECIALTY_ALLOWED_SIZES,
    type SpecialtyPizzaId,
    type SpecialtySizeId,
    type MenuItem,
} from "@/lib/menu";
import { formatMoney } from "@/lib/currency";

export default function SpecialtyGrid() {
    const { addItem } = useCart();
    const [isOpen, setIsOpen] = useState(false);
    const [activePizzaId, setActivePizzaId] = useState<SpecialtyPizzaId | null>(
        null
    );
    const [selectedSize, setSelectedSize] = useState<SpecialtySizeId | null>(
        null
    );

    const activePizza = activePizzaId
        ? SPECIALTY_PIZZAS.find((p) => p.id === activePizzaId) ?? null
        : null;

    const openModal = (pizzaId: SpecialtyPizzaId) => {
        setActivePizzaId(pizzaId);

        // Default size = first allowed size that has a price entry
        const priceTable = SPECIALTY_PRICES[pizzaId];
        const firstSize = SPECIALTY_ALLOWED_SIZES.find(
            (s) => priceTable[s] != null
        );
        setSelectedSize(firstSize ?? null);

        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setActivePizzaId(null);
        setSelectedSize(null);
    };

    let finalPrice = 0;
    if (activePizza && selectedSize) {
        const priceTable = SPECIALTY_PRICES[activePizza.id];
        const price = priceTable[selectedSize];
        if (typeof price === "number") {
            finalPrice = price;
        }
    }

    const handleAddToCart = () => {
        if (!activePizza || !selectedSize || !finalPrice) return;

        const name = `${activePizza.label} (${selectedSize}")`;
        const id = `${activePizza.id}-${selectedSize}`;

        const item: MenuItem = {
            id,
            name,
            price: finalPrice,
            desc: "Specialty Pizza",
            category: "Specialty",
        };

        addItem(item);
        closeModal();
    };

    return (
        <>
            {/* Grid of specialty pizza types */}
            <div className="grid md:grid-cols-2 gap-4">
                {SPECIALTY_PIZZAS.map((pizza) => (
                    <div
                        key={pizza.id}
                        className="border rounded-xl p-4 flex flex-col justify-between bg-[var(--card)]"
                    >
                        <div>
                            <div className="font-semibold text-[var(--foreground)]">
                                {pizza.label}
                            </div>
                            <p className="text-xs text-[var(--muted)] mt-1">
                                Available in 8&quot;, 12&quot;, 14&quot;, 16&quot;, and
                                18&quot; (based on menu pricing).
                            </p>
                        </div>
                        <div className="mt-3 flex justify-end">
                            <button
                                onClick={() => openModal(pizza.id)}
                                className="text-xs px-3 py-1 rounded-full border border-[var(--orange)] text-[var(--orange)] hover:bg-[var(--orange)] hover:text-black transition"
                            >
                                Customize &amp; Add
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isOpen && activePizza && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <div className="bg-[var(--background)] rounded-xl max-w-md w-full p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold">
                                {activePizza.label} – Choose Size
                            </h2>
                            <button
                                onClick={closeModal}
                                className="text-sm text-[var(--muted)]"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Size selection */}
                        <div className="mb-4">
                            <h3 className="text-sm font-semibold mb-2">Size</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {SPECIALTY_ALLOWED_SIZES.map((size) => {
                                    const price =
                                        SPECIALTY_PRICES[activePizza.id][size] ?? null;
                                    if (price == null) return null;

                                    return (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => setSelectedSize(size)}
                                            className={[
                                                "border rounded-lg px-3 py-2 text-sm text-left",
                                                selectedSize === size
                                                    ? "border-[var(--orange)] bg-[var(--orange)]/10"
                                                    : "border-[var(--border)]",
                                            ].join(" ")}
                                        >
                                            <div>{size}&#34;</div>
                                            <div className="text-xs text-[var(--muted)]">
                                                {formatMoney(price)}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Footer: price + add button */}
                        <div className="flex justify-between items-center mt-4 border-t pt-3">
                            <div className="text-sm">
                                <div className="text-[var(--muted)]">Price</div>
                                <div className="font-semibold text-[var(--orange)]">
                                    {selectedSize ? formatMoney(finalPrice || 0) : "--"}
                                </div>
                            </div>
                            <button
                                disabled={!selectedSize}
                                onClick={handleAddToCart}
                                className={[
                                    "px-4 py-2 rounded-full text-sm font-semibold",
                                    selectedSize
                                        ? "bg-[var(--orange)] text-black"
                                        : "bg-gray-300 text-gray-600 cursor-not-allowed",
                                ].join(" ")}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
