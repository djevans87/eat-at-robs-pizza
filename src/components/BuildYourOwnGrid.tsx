// src/components/BuildYourOwnGrid.tsx
"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/lib/menu";
import {
    BUILD_YOUR_OWN_BASES,
    BUILD_YOUR_OWN_SIZES,
    BUILD_YOUR_OWN_TOPPINGS,
    BUILD_YOUR_OWN_CRUSTS,
    BUILD_YOUR_OWN_PRICES,
    BUILD_YOUR_OWN_CRUST_SIZE_LIMITS,
    BUILD_YOUR_OWN_CRUST_BASE_LIMITS,
    type BuildYourOwnBaseId,
    type BuildYourOwnSizeId,
    type CrustType,
    type ToppingId,
} from "@/lib/menu";
import { formatMoney } from "@/lib/currency";

export default function BuildYourOwnGrid() {
    const { addItem } = useCart();
    const [isOpen, setIsOpen] = useState(false);
    const [activeBaseId, setActiveBaseId] = useState<BuildYourOwnBaseId | null>(
        null
    );
    const [selectedSize, setSelectedSize] = useState<BuildYourOwnSizeId | null>(
        null
    );
    const [selectedCrust, setSelectedCrust] = useState<CrustType | null>(null);
    const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>([]);

    const activeBase = activeBaseId
        ? BUILD_YOUR_OWN_BASES.find((b) => b.id === activeBaseId) ?? null
        : null;

    const openModal = (baseId: BuildYourOwnBaseId) => {
        setActiveBaseId(baseId);
        // default crust: Traditional
        const defaultCrust: CrustType = "Traditional Hand Tossed";
        setSelectedCrust(defaultCrust);
        // default size: first allowed size for that crust
        const allowedSizes = BUILD_YOUR_OWN_CRUST_SIZE_LIMITS[defaultCrust];
        setSelectedSize(allowedSizes[0] ?? null);
        setSelectedToppings([]);
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setActiveBaseId(null);
        setSelectedSize(null);
        setSelectedCrust(null);
        setSelectedToppings([]);
    };

    const toggleTopping = (topping: ToppingId) => {
        setSelectedToppings((prev) =>
            prev.includes(topping)
                ? prev.filter((t) => t !== topping)
                : [...prev, topping]
        );
    };

    const handleCrustChange = (crust: CrustType) => {
        setSelectedCrust(crust);
        // reset size to first allowed for this crust
        const allowedSizes = BUILD_YOUR_OWN_CRUST_SIZE_LIMITS[crust];
        setSelectedSize(allowedSizes[0] ?? null);
    };

    // Allowed sizes for the current crust
    const allowedSizeIds: BuildYourOwnSizeId[] =
        selectedCrust != null
            ? BUILD_YOUR_OWN_CRUST_SIZE_LIMITS[selectedCrust]
            : BUILD_YOUR_OWN_SIZES.map((s) => s.id);

    // Is this base allowed for the current crust?
    const baseAllowedForCrust =
        activeBase &&
        selectedCrust &&
        BUILD_YOUR_OWN_CRUST_BASE_LIMITS[selectedCrust].includes(activeBase.id);

    // Price calculation
    let finalPrice = 0;
    if (activeBase && selectedSize) {
        const basePrice = BUILD_YOUR_OWN_PRICES[activeBase.id][selectedSize];
        const included = activeBase.includedToppings;
        const extraCount = Math.max(0, selectedToppings.length - included);
        const extraCharge = extraCount * 0.5; // $0.50 each after included
        finalPrice = basePrice + extraCharge;
    }

    const handleAddToCart = () => {
        if (!activeBase || !selectedSize || !selectedCrust || !finalPrice) return;
        if (!baseAllowedForCrust) return;

        const sizeObj = BUILD_YOUR_OWN_SIZES.find((s) => s.id === selectedSize);
        const sizeLabel = sizeObj ? sizeObj.label : "";
        const toppingsLabel = selectedToppings.length
            ? ` (${selectedToppings.join(", ")})`
            : "";

        const customItem: MenuItem = {
            id:
                `byo-${activeBase.id}-${selectedSize}-` +
                selectedCrust.replace(/\s+/g, "-").toLowerCase() +
                "-" +
                (selectedToppings.slice().sort().join("-") || "plain"),
            name: `${activeBase.label} - ${sizeLabel} – ${selectedCrust}${toppingsLabel}`,
            price: finalPrice,
            desc: "Build Your Own Pizza",
            category: "Build Your Own",
        };

        addItem(customItem);
        closeModal();
    };

    return (
        <>
            {/* Grid of base BYO options */}
            <div className="grid md:grid-cols-2 gap-4">
                {BUILD_YOUR_OWN_BASES.map((base) => (
                    <div
                        key={base.id}
                        className="border rounded-xl p-4 flex flex-col justify-between bg-[var(--card)]"
                    >
                        <div>
                            <div className="font-semibold text-[var(--foreground)]">
                                {base.label}
                            </div>
                            <p className="text-xs text-[var(--muted)] mt-1">
                                Choose crust, size & toppings. Includes {base.includedToppings}{" "}
                                topping
                                {base.includedToppings === 1 ? "" : "s"}. Extra toppings
                                +$0.50 each.
                            </p>
                        </div>
                        <div className="mt-3 flex justify-end">
                            <button
                                onClick={() => openModal(base.id)}
                                className="text-xs px-3 py-1 rounded-full border border-[var(--orange)] text-[var(--orange)] hover:bg-[var(--orange)] hover:text-black transition"
                            >
                                Customize & Add
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isOpen && activeBase && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <div className="bg-[var(--background)] rounded-xl max-w-lg w-full p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold">
                                {activeBase.label} – Build Your Own
                            </h2>
                            <button
                                onClick={closeModal}
                                className="text-sm text-[var(--muted)]"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Crust selection */}
                        <div className="mb-4">
                            <h3 className="text-sm font-semibold mb-2">Choose a crust</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {BUILD_YOUR_OWN_CRUSTS.map((crust) => (
                                    <button
                                        key={crust}
                                        type="button"
                                        onClick={() => handleCrustChange(crust)}
                                        className={[
                                            "border rounded-lg px-3 py-2 text-xs text-left",
                                            selectedCrust === crust
                                                ? "border-[var(--orange)] bg-[var(--orange)]/10"
                                                : "border-[var(--border)]",
                                        ].join(" ")}
                                    >
                                        {crust}
                                    </button>
                                ))}
                            </div>
                            {selectedCrust && !baseAllowedForCrust && (
                                <p className="mt-2 text-[10px] text-red-500">
                                    This combination isn&apos;t available with {selectedCrust}.
                                    <br />
                                    For example:
                                    <br />
                                    • New York Style: cheese, 1, 2, or 3 item only (16&#34;)
                                    <br />
                                    • Detroit &amp; Gluten Free: 1–5 item only.
                                </p>
                            )}
                        </div>

                        {/* Size selection (filtered by crust) */}
                        <div className="mb-4">
                            <h3 className="text-sm font-semibold mb-2">Choose a size</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {BUILD_YOUR_OWN_SIZES.filter((s) =>
                                    allowedSizeIds.includes(s.id)
                                ).map((size) => (
                                    <button
                                        key={size.id}
                                        type="button"
                                        onClick={() => setSelectedSize(size.id)}
                                        className={[
                                            "border rounded-lg px-3 py-2 text-sm text-left",
                                            selectedSize === size.id
                                                ? "border-[var(--orange)] bg-[var(--orange)]/10"
                                                : "border-[var(--border)]",
                                        ].join(" ")}
                                    >
                                        <div>{size.label}</div>
                                        <div className="text-xs text-[var(--muted)]">
                                            {formatMoney(
                                                BUILD_YOUR_OWN_PRICES[activeBase.id][size.id]
                                            )}{" "}
                                            base
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Toppings selection */}
                        <div className="mb-4">
                            <h3 className="text-sm font-semibold mb-1">Toppings</h3>
                            <p className="text-[10px] text-[var(--muted)] mb-2">
                                Includes {activeBase.includedToppings} topping
                                {activeBase.includedToppings === 1 ? "" : "s"}. Extra toppings
                                +$0.50 each.
                            </p>
                            <div className="grid grid-cols-2 gap-2 max-h-40 overflow-auto">
                                {BUILD_YOUR_OWN_TOPPINGS.map((topping) => {
                                    const checked = selectedToppings.includes(topping);
                                    return (
                                        <label
                                            key={topping}
                                            className={[
                                                "flex items-center gap-2 border rounded-md px-2 py-1 text-xs cursor-pointer",
                                                checked
                                                    ? "border-[var(--orange)] bg-[var(--orange)]/10"
                                                    : "border-[var(--border)]",
                                            ].join(" ")}
                                        >
                                            <input
                                                type="checkbox"
                                                className="h-3 w-3"
                                                checked={checked}
                                                onChange={() => toggleTopping(topping)}
                                            />
                                            <span>{topping}</span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Footer: price + add button */}
                        <div className="flex justify-between items-center mt-4 border-t pt-3">
                            <div className="text-sm">
                                <div className="text-[var(--muted)]">Current Price</div>
                                <div className="font-semibold text-[var(--orange)]">
                                    {selectedSize ? formatMoney(finalPrice || 0) : "--"}
                                </div>
                            </div>

                            <button
                                disabled={
                                    !selectedSize || !selectedCrust || !baseAllowedForCrust
                                }
                                onClick={handleAddToCart}
                                className={[
                                    "px-4 py-2 rounded-full text-sm font-semibold",
                                    selectedSize && selectedCrust && baseAllowedForCrust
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
