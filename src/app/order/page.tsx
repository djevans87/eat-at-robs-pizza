"use client";

import { useCart } from "@/context/CartContext";
import SquareCard from "@/components/SquareCard";
import { formatMoney, toCents } from "@/lib/currency";
import {TAX_RATE} from "@/lib/menu";

export default function OrderPage() {
    const { lines, removeItem, setQuantity, clear } = useCart();

    // --- compute subtotal ---
    const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return (
        <section className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-10">
            {/* --- Left Side: Order Summary --- */}
            <div>
                <h1 className="text-3xl font-bold mb-4">Your Order</h1>

                {lines.length === 0 ? (
                    <p className="text-[var(--muted)]">Your cart is empty.</p>
                ) : (
                    <ul className="space-y-3">
                        {lines.map((line) => (
                            <li key={line.id} className="flex justify-between items-center">
                                <div>
                                    <div className="font-semibold">{line.name}</div>

                                    <div className="flex items-center gap-2 mt-1">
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
                                        className="text-xs text-[var(--muted)] mt-1 underline"
                                        onClick={() => removeItem(line.id)}
                                    >
                                        Remove
                                    </button>
                                </div>

                                <div className="font-semibold text-[var(--orange)]">
                                    {formatMoney(line.price * line.quantity)}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                {/* Totals */}
                <div className="mt-6 border-t pt-4 space-y-1">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{formatMoney(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Tax</span>
                        <span>{formatMoney(tax)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>{formatMoney(total)}</span>
                    </div>
                </div>
            </div>

            {/* --- Right Side: Square Payment --- */}
            <div>
                <h2 className="text-xl font-semibold mb-3">Payment</h2>

                {lines.length === 0 ? (
                    <p className="text-[var(--muted)]">Add items to your cart first.</p>
                ) : (
                    <SquareCard
                        amountCents={toCents(total)}
                        onPaid={(paymentId) => {
                            clear(); // clear the cart
                            alert(`Payment complete! Order ID: ${paymentId}`);
                        }}
                    />
                )}

                <p className="text-xs text-gray-500 mt-2">
                    Payments handled securely by Square.
                </p>
            </div>
        </section>
    );
}
