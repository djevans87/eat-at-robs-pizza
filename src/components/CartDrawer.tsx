"use client";

import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/currency";
import {TAX_RATE} from "@/lib/menu";


type CartDrawerProps = {
    open: boolean;
    onClose: () => void;
};

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
    const { lines, setQuantity, removeItem, clear } = useCart();

    if (!open) return null;

    const subtotal = lines.reduce(
        (sum, line) => sum + line.price * line.quantity,
        0
    );
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer */}
            <aside className="relative h-full w-full max-w-md bg-[var(--surface)] border-l border-[var(--border)] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
                    <h2 className="text-lg font-bold text-[var(--foreground)]">
                        Your Cart
                    </h2>
                    <button onClick={onClose} aria-label="Close cart">
                        ✕
                    </button>
                </div>

                {/* Cart contents */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                    {lines.length === 0 ? (
                        <p className="text-sm text-[var(--muted)]">
                            Your cart is empty. Add something tasty!
                        </p>
                    ) : (
                        lines.map((line) => (
                            <div
                                key={line.id}
                                className="flex justify-between items-start gap-3 border-b border-[var(--border)] pb-2"
                            >
                                <div className="flex-1">
                                    <div className="font-semibold text-[var(--foreground)]">
                                        {line.name}
                                    </div>
                                    <div className="mt-1 flex items-center gap-2">
                                        <button
                                            className="px-2 py-1 bg-[var(--orange)] text-white rounded"
                                            onClick={() => setQuantity(line.id, line.quantity - 1)}
                                        >
                                            –
                                        </button>
                                        <span>{line.quantity}</span>
                                        <button
                                            className="px-2 py-1 bg-[var(--orange)] text-white rounded"
                                            onClick={() => setQuantity(line.id, line.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        className="mt-1 text-xs text-[var(--muted)] underline"
                                        onClick={() => removeItem(line.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="text-sm font-semibold text-[var(--orange)]">
                                    {formatMoney(line.price * line.quantity)}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer / totals */}
                {lines.length > 0 && (
                    <div className="border-t border-[var(--border)] px-4 py-3 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Subtotal</span>
                            <span>{formatMoney(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span>Tax</span>
                            <span>{formatMoney(tax)}</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                            <span>Total</span>
                            <span>{formatMoney(total)}</span>
                        </div>

                        <div className="mt-3 flex gap-2">
                            <button
                                className="flex-1 rounded-full border px-4 py-2 text-sm font-semibold uppercase tracking-wide"
                                onClick={() => {
                                    clear();
                                    onClose();
                                }}
                            >
                                Clear Cart
                            </button>
                            <a
                                href="/payment"
                                onClick={onClose}
                                className="flex-1 inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-wide"
                            >
                                Checkout
                            </a>
                        </div>
                    </div>
                )}
            </aside>
        </div>
    );
}
