"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";
import SquareCard from "@/components/SquareCard";
import { formatMoney, toCents } from "@/lib/currency";
import { TAX_RATE } from "@/lib/menu";

function digitsOnly(s: string) {
    return s.replace(/[^\d]/g, "");
}

function formatPhoneForPayload(input: string) {
    // Square likes E.164. For US numbers:
    const d = digitsOnly(input);
    if (d.length === 10) return `+1${d}`;
    if (d.length === 11 && d.startsWith("1")) return `+${d}`;
    return d; // fallback
}

export default function PaymentPage() {
    const { lines, removeItem, setQuantity, clear } = useCart();

    // --- customer info ---
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [emailReceipt, setEmailReceipt] = useState(false);

    // --- tip ---
    const [tipMode, setTipMode] = useState<"none" | "pct" | "custom">("pct");
    const [tipPct, setTipPct] = useState<number>(15);
    const [tipCustom, setTipCustom] = useState<string>("");

    const tipBase =
        "rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-wide transition " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40";

    const tipSelected =
        "bg-[var(--orange)] text-[var(--background)] border-[var(--orange)] shadow-md shadow-black/50 ring-4 ring-[var(--orange)]/60";

    const tipUnselected =
        "bg-black/40 text-[var(--foreground)] border-[var(--border)] hover:border-[var(--orange)] hover:bg-black/55";

    // --- totals ---
    const subtotal = useMemo(
        () => lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
        [lines]
    );

    const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);

    // --- processing fee (example numbers; adjust if you want) ---
    const PROCESSING_FEE_RATE = 0.03; // 3%
    const PROCESSING_FEE_FLAT = 0.1;  // $0.10
    const processingFee = useMemo(() => {
        if (lines.length === 0) return 0;
        const base = subtotal + tax; // fee base (before tip)
        const fee = base * PROCESSING_FEE_RATE + PROCESSING_FEE_FLAT;
        return Math.round(fee * 100) / 100;
    }, [lines.length, subtotal, tax]);

    const tipCents = useMemo(() => {
        if (lines.length === 0) return 0;
        if (tipMode === "none") return 0;

        if (tipMode === "custom") {
            const n = Number(tipCustom);
            return Number.isFinite(n) && n >= 0 ? n : 0;
        }

        // pct tip on subtotal (common)
        return Math.round(subtotal * (tipPct / 100) * 100) / 100;
    }, [lines.length, subtotal, tipMode, tipPct, tipCustom]);

    const total = useMemo(
        () => subtotal + tax + processingFee + tipCents,
        [subtotal, tax, processingFee, tipCents]
    );

    // --- validations ---
    const phoneDigits = digitsOnly(phone);
    const isNameValid = name.trim().length >= 2;
    const isPhoneValid = phoneDigits.length >= 10;
    const isEmailValid =
        email.trim().length === 0 ||
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    const customer = useMemo(() => {
        const emailToSend =
            emailReceipt && email.trim().length > 0 ? email.trim() : undefined;

        return {
            name: name.trim(),
            phone: formatPhoneForPayload(phone),
            email: emailToSend,
        };
    }, [name, phone, email, emailReceipt]);

    const canPay =
        lines.length > 0 &&
        isNameValid &&
        isPhoneValid &&
        isEmailValid &&
        total > 0;

    return (
        /* === FULL PAGE CENTER WRAPPER === */
        <div className="min-h-[calc(100vh-120px)] flex items-center justify-center px-4 py-10">
            {/* === ORDER CARD === */}
            <section className="w-full max-w-6xl grid md:grid-cols-2 gap-10 bg-black/80 rounded-2xl p-8 border border-[var(--border)]">
                {/* --- Left Side: Order + Customer + Tip --- */}
                <div>
                    <h1 className="text-3xl font-bold mb-4 text-[var(--foreground)]">
                        Your Order
                    </h1>

                    {lines.length === 0 ? (
                        <p className="text-[var(--muted)]">Your cart is empty.</p>
                    ) : (
                        <ul className="space-y-3">
                            {lines.map((line) => (
                                <li
                                    key={line.id}
                                    className="flex justify-between items-start gap-4"
                                >
                                    <div className="min-w-0">
                                        <div className="font-semibold text-[var(--foreground)] truncate">
                                            {line.name}
                                        </div>

                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                type="button"
                                                className="px-3 py-1 bg-[var(--orange)] text-[var(--background)] rounded font-bold"
                                                onClick={() => setQuantity(line.id, line.quantity - 1)}
                                            >
                                                –
                                            </button>
                                            <span className="text-[var(--foreground)]">
                        {line.quantity}
                      </span>
                                            <button
                                                type="button"
                                                className="px-3 py-1 bg-[var(--orange)] text-[var(--background)] rounded font-bold"
                                                onClick={() => setQuantity(line.id, line.quantity + 1)}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            className="text-xs text-[var(--muted)] mt-2 underline"
                                            onClick={() => removeItem(line.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    <div className="font-semibold text-[var(--orange)] whitespace-nowrap">
                                        {formatMoney(line.price * line.quantity)}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Customer Info */}
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-3 text-[var(--foreground)]">
                            Customer Info
                        </h2>

                        <div className="grid gap-3">
                            <label className="grid gap-1">
                                <span className="text-sm text-[var(--muted)]">Name *</span>
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="rounded-lg border border-[var(--border)] bg-black/40 px-3 py-2 text-[var(--foreground)]"
                                    placeholder="First & Last name"
                                    maxLength={20}
                                />
                                {!isNameValid && name.length > 0 && (
                                    <span className="text-xs text-red-400">
                    Please enter your name.
                  </span>
                                )}
                            </label>

                            <label className="grid gap-1">
                                <span className="text-sm text-[var(--muted)]">Telephone *</span>
                                <input
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="rounded-lg border border-[var(--border)] bg-black/40 px-3 py-2 text-[var(--foreground)]"
                                    placeholder="(517) 555-1234"
                                    inputMode="tel"
                                />
                                {!isPhoneValid && phone.length > 0 && (
                                    <span className="text-xs text-red-400">
                    Please enter a valid phone number.
                  </span>
                                )}
                            </label>

                            <label className="grid gap-1">
                <span className="text-sm text-[var(--muted)]">
                  Email (optional)
                </span>
                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="rounded-lg border border-[var(--border)] bg-black/40 px-3 py-2 text-[var(--foreground)]"
                                    placeholder="you@email.com"
                                    inputMode="email"
                                />
                                {!isEmailValid && email.length > 0 && (
                                    <span className="text-xs text-red-400">
                    Please enter a valid email address.
                  </span>
                                )}
                            </label>

                            <label className="flex items-center gap-2 text-sm text-[var(--muted)]">
                                <input
                                    type="checkbox"
                                    checked={emailReceipt}
                                    disabled={email.trim().length === 0 || !isEmailValid}
                                    onChange={(e) => setEmailReceipt(e.target.checked)}
                                />
                                Email me a receipt (requires email)
                            </label>
                        </div>
                    </div>

                    {/* Tip */}
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-3 text-[var(--foreground)]">
                            Tip
                        </h2>



                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                className={`${tipBase} ${tipMode === "none" ? tipSelected : tipUnselected}`}
                                onClick={() => setTipMode("none")}
                                aria-pressed={tipMode === "none"}
                            >
                                No Tip
                            </button>

                            {[10, 15, 20].map((pct) => {
                                const selected = tipMode === "pct" && tipPct === pct;
                                return (
                                    <button
                                        key={pct}
                                        type="button"
                                        className={`${tipBase} ${selected ? tipSelected : tipUnselected}`}
                                        onClick={() => {
                                            setTipMode("pct");
                                            setTipPct(pct);
                                        }}
                                        aria-pressed={selected}
                                    >
                                        {pct}%
                                    </button>
                                );
                            })}

                            <button
                                type="button"
                                className={`${tipBase} ${tipMode === "custom" ? tipSelected : tipUnselected}`}
                                onClick={() => setTipMode("custom")}
                                aria-pressed={tipMode === "custom"}
                            >
                                Custom
                            </button>
                        </div>


                        {tipMode === "custom" && (
                            <div className="mt-3 grid gap-1 max-w-xs">
                <span className="text-sm text-[var(--muted)]">
                  Custom tip amount
                </span>
                                <input
                                    value={tipCustom}
                                    onChange={(e) => setTipCustom(e.target.value)}
                                    className="rounded-lg border border-[var(--border)] bg-black/40 px-3 py-2 text-[var(--foreground)]"
                                    placeholder="5.00"
                                    inputMode="decimal"
                                />
                            </div>
                        )}
                    </div>

                    {/* Totals */}
                    <div className="mt-8 border-t border-[var(--border)] pt-4 space-y-1 text-[var(--foreground)]">
                        <div className="flex justify-between">
                            <span className="text-[var(--muted)]">Subtotal</span>
                            <span>{formatMoney(subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[var(--muted)]">Tax</span>
                            <span>{formatMoney(tax)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[var(--muted)]">Processing Fee</span>
                            <span>{formatMoney(processingFee)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[var(--muted)]">Tip</span>
                            <span>{formatMoney(tipCents)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-lg">
                            <span>Total</span>
                            <span className="text-[var(--orange)]">{formatMoney(total)}</span>
                        </div>
                    </div>
                </div>

                {/* --- Right Side: Square Payment --- */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-xl font-semibold mb-3 text-[var(--foreground)]">
                        Payment
                    </h2>

                    {lines.length === 0 ? (
                        <p className="text-[var(--muted)]">Add items to your cart first.</p>
                    ) : (
                        <>
                            <SquareCard
                                lines={lines.map((l) => ({id: l.id, quantity: l.quantity}))}
                                tipCents={tipCents}
                                customer={customer}
                                emailReceipt={emailReceipt}
                                onPaidAction={(paymentId) => {
                                    clear();
                                    alert(`Payment complete! Order ID: ${paymentId}`);
                                }} amountCents={0}                            />


                            {!canPay && (
                                <p className="mt-3 text-sm text-[var(--muted)]">
                                    Enter your <span className="text-[var(--foreground)] font-semibold">name</span>{" "}
                                    and a valid{" "}
                                    <span className="text-[var(--foreground)] font-semibold">telephone</span>{" "}
                                    before paying.
                                </p>
                            )}
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
