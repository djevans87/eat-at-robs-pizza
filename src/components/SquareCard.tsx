"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
    amountCents: number;
    onPaid: (paymentId: string) => void;
};

declare global {
    interface Window {
        Square?: any;
    }
}

export default function SquareCard({ amountCents, onPaid }: Props) {
    const [loading, setLoading] = useState(true);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const cardContainerRef = useRef<HTMLDivElement | null>(null);
    const cardRef = useRef<any>(null); // Square card instance

    const appId = process.env.NEXT_PUBLIC_SQUARE_APP_ID!;
    const locationId = process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID!;

    useEffect(() => {
        let cancelled = false;

        async function loadSquareSdk() {
            try {
                if (!appId || !locationId) {
                    setError("Square is not configured. Missing App ID or Location ID.");
                    setLoading(false);
                    return;
                }

                // If script already on page, don't add again
                if (!window.Square) {
                    await new Promise<void>((resolve, reject) => {
                        const script = document.createElement("script");
                        // sandbox URL; switch to production when ready
                        script.src = "https://sandbox.web.squarecdn.com/v1/square.js";
                        script.async = true;
                        script.onload = () => resolve();
                        script.onerror = () => reject(new Error("Failed to load Square SDK"));
                        document.head.appendChild(script);
                    });
                }

                if (cancelled) return;

                if (!window.Square) {
                    setError("Square SDK failed to initialize.");
                    setLoading(false);
                    return;
                }

                const payments = window.Square.payments(appId, locationId);
                const card = await payments.card();
                await card.attach(cardContainerRef.current);
                cardRef.current = card;

                if (!cancelled) {
                    setLoading(false);
                }
            } catch (err: any) {
                console.error(err);
                if (!cancelled) {
                    setError("Error setting up payment form.");
                    setLoading(false);
                }
            }
        }

        loadSquareSdk();

        return () => {
            cancelled = true;
        };
    }, [appId, locationId]);

    async function handlePay() {
        if (!cardRef.current) return;
        if (amountCents <= 0) {
            setError("Your total must be greater than $0.00.");
            return;
        }

        setSubmitLoading(true);
        setError(null);

        try {
            const result = await cardRef.current.tokenize();
            if (result.status !== "OK") {
                console.error("Tokenization failed:", result);
                setError("Could not process card. Please check your details.");
                setSubmitLoading(false);
                return;
            }

            const res = await fetch("/api/payments", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                    sourceId: result.token,
                    amountCents,
                }),
            });

            const data = await res.json();
            if (!res.ok || data.error) {
                setError(data.error ?? "Payment failed. Please try again.");
            } else {
                onPaid(data.payment.id);
            }
        } catch (err: any) {
            console.error(err);
            setError("Unexpected error while processing payment.");
        } finally {
            setSubmitLoading(false);
        }
    }

    return (
        <div className="space-y-3">
            {error && (
                <p className="text-sm text-red-500 bg-red-950/30 border border-red-900 rounded px-3 py-2">
                    {error}
                </p>
            )}

            {/* Card UI container */}
            <div
                ref={cardContainerRef}
                className="border border-[var(--border)] rounded-lg p-3 bg-[var(--background)]"
            >
                {loading && (
                    <p className="text-sm text-[var(--muted)]">
                        Loading secure payment form...
                    </p>
                )}
            </div>

            <button
                type="button"
                onClick={handlePay}
                disabled={loading || submitLoading || amountCents <= 0}
                className="w-full mt-2 inline-flex items-center justify-center rounded-full border px-6 py-3 text-lg font-bold uppercase tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {submitLoading ? "Processing..." : "Pay Now"}
            </button>

            <p className="text-xs text-[var(--muted)]">

                Payments handled securely by Square.
            </p>
        </div>
    );
}
