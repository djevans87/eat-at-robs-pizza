"use client";

import {useEffect, useRef, useState} from "react";

type Props = {
    amountCents: number;
    lines: Array<{ id: string; quantity: number }>;
    tipCents: number;
    customer: { name: string; phone: string; email?: string };
    emailReceipt?: boolean;
    onPaidAction: (paymentId: string) => void;
};


// --- Square Web Payments SDK minimal typings ---
type TokenizeError = { message: string };

type TokenizeOk = {
    status: "OK";
    token: string;
};

type TokenizeFail = {
    status: string; // e.g. "FAILED"
    errors?: TokenizeError[];
};

type SquareTokenizeResult = TokenizeOk | TokenizeFail;

type SquareCardInstance = {
    attach: (el: HTMLElement) => Promise<void>;
    tokenize: () => Promise<SquareTokenizeResult>;
    destroy?: () => void;
};

type SquarePayments = {
    card: () => Promise<SquareCardInstance>;
};

type SquareGlobal = {
    payments: (appId: string, locationId: string) => SquarePayments;
};

declare global {
    interface Window {
        Square?: SquareGlobal;
    }
}

// --- type guards ---
function isTokenizeOk(r: SquareTokenizeResult): r is TokenizeOk {
    return r.status === "OK";
}

function getTokenizeErrorMessage(r: SquareTokenizeResult): string {
    if (isTokenizeOk(r)) return "";
    return (
        r.errors?.[0]?.message ??
        "Could not tokenize card details. Please check your card info."
    );
}

type PaymentsApiResponse =
    | { payment: { id: string } }
    | { error: string };

async function safeJson(res: Response): Promise<PaymentsApiResponse> {
    const text = await res.text();

    try {
        const parsed = JSON.parse(text) as unknown;

        if (
            typeof parsed === "object" &&
            parsed !== null &&
            "error" in parsed &&
            typeof (parsed as { error: unknown }).error === "string"
        ) {
            return {error: (parsed as { error: string }).error};
        }

        if (
            typeof parsed === "object" &&
            parsed !== null &&
            "payment" in parsed &&
            typeof (parsed as { payment: unknown }).payment === "object" &&
            (parsed as { payment: unknown }).payment !== null &&
            "id" in (parsed as { payment: { id?: unknown } }).payment &&
            typeof (parsed as { payment: { id: unknown } }).payment.id === "string"
        ) {
            return {payment: {id: (parsed as { payment: { id: string } }).payment.id}};
        }

        return {error: "Unexpected response from payment server."};
    } catch {
        // HTML or other non-json (fixes Unexpected token '<')
        const snippet = text.slice(0, 200);
        return {error: `Non-JSON response from server: ${snippet}`};
    }
}

function loadSquareScript(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(
            'script[data-square-sdk="true"]'
        );

        if (existing) {
            if (existing.getAttribute("data-loaded") === "true") {
                resolve();
                return;
            }
            existing.addEventListener("load", () => resolve(), {once: true});
            existing.addEventListener(
                "error",
                () => reject(new Error("Failed to load Square SDK")),
                {once: true}
            );
            return;
        }

        const script = document.createElement("script");
        script.src = "https://sandbox.web.squarecdn.com/v1/square.js";
        script.async = true;
        script.dataset.squareSdk = "true";

        script.addEventListener("load", () => {
            script.setAttribute("data-loaded", "true");
            resolve();
        });
        script.addEventListener("error", () => reject(new Error("Failed to load Square SDK")));

        document.head.appendChild(script);
    });
}

export default function SquareCard({
                                       amountCents,
                                       lines,
                                       tipCents,
                                       customer,
                                       onPaidAction,
                                   }: Props) {
    const [loading, setLoading] = useState(true);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const cardContainerRef = useRef<HTMLDivElement | null>(null);
    const cardRef = useRef<SquareCardInstance | null>(null);

    const appId = process.env.NEXT_PUBLIC_SQUARE_APP_ID ?? "";
    const locationId = process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID ?? "";

    useEffect(() => {
        let cancelled = false;

        async function init(): Promise<void> {
            try {
                if (!appId || !locationId) {
                    setError("Square is not configured (missing App ID or Location ID).");
                    setLoading(false);
                    return;
                }

                await loadSquareScript();
                if (cancelled) return;

                if (!window.Square) {
                    setError("Square SDK failed to initialize.");
                    setLoading(false);
                    return;
                }

                const container = cardContainerRef.current;
                if (!container) {
                    setError("Payment form container not found.");
                    setLoading(false);
                    return;
                }

                const payments = window.Square.payments(appId, locationId);
                const card = await payments.card();
                await card.attach(container);

                cardRef.current = card;
                if (!cancelled) setLoading(false);
            } catch (e: unknown) {
                console.error(e);
                if (!cancelled) {
                    setError(e instanceof Error ? e.message : "Error setting up payment form.");
                    setLoading(false);
                }
            }
        }

        void init();

        return () => {
            cancelled = true;
            cardRef.current?.destroy?.();
            cardRef.current = null;
        };
    }, [appId, locationId]);

    async function handlePay(): Promise<void> {
        const card = cardRef.current;
        if (!card) return;

        if (amountCents <= 0) {
            setError("Your total must be greater than $0.00.");
            return;
        }

        // Basic customer validation to prevent 400s
        if (!customer?.name?.trim() || customer.name.trim().length < 2) {
            setError("Please enter your name before paying.");
            return;
        }
        if (!customer?.phone?.trim() || customer.phone.trim().length < 10) {
            setError("Please enter a valid phone number before paying.");
            return;
        }

        setSubmitLoading(true);
        setError(null);

        try {
            const tokenizeResult = await card.tokenize();

            if (!isTokenizeOk(tokenizeResult)) {
                setError(getTokenizeErrorMessage(tokenizeResult));
                return;
            }

            // If email exists, request an emailed receipt; otherwise false.
            const emailReceipt = Boolean(customer.email && customer.email.trim().length > 0);

            const res = await fetch("/api/payments", {
                method: "POST",
                headers: {"content-type": "application/json"},
                body: JSON.stringify({
                    sourceId: tokenizeResult.token,
                    lines,
                    tipCents,
                    customer,
                    emailReceipt,
                }),
            });


            const data = await safeJson(res);

            if (!res.ok) {
                // show server error message if present
                setError("error" in data ? data.error : "Payment failed.");
                return;
            }

            if ("error" in data) {
                setError(data.error);
                return;
            }

            onPaidAction(data.payment.id);
        } catch (e: unknown) {
            console.error(e);
            setError(e instanceof Error ? e.message : "Unexpected payment error.");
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

            <div
                ref={cardContainerRef}
                className="border border-[var(--border)] rounded-lg p-3 bg-[var(--background)]"
            >
                {loading && (
                    <p className="text-sm text-[var(--muted)]">Loading secure payment form...</p>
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
                Payments handled securely by Square (Sandbox).
            </p>
        </div>
    );
}
