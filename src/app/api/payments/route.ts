import { NextRequest } from "next/server";
import { SquareClient, SquareEnvironment } from "square";
import { z } from "zod";
import { MENU, TAX_RATE } from "@/lib/menu";
import { toCents } from "@/lib/currency";

const LineSchema = z.object({
    id: z.string().min(1),
    quantity: z.number().int().min(1).max(20),
});

const BodySchema = z.object({
    sourceId: z.string().min(1),

    // ✅ send cart lines instead of amountCents
    lines: z.array(LineSchema).min(1),

    // ✅ tip as cents (can be 0)
    tipCents: z.number().int().min(0).max(5000).default(0),

    // optional toggle: only email receipt if true
    emailReceipt: z.boolean().optional(),

    customer: z.object({
        name: z.string().min(2, "Name is required").max(60),
        phone: z.string().min(10, "Phone is required").max(30),
        email: z.string().email().optional(),
    }),
});

const client = new SquareClient({
    token: process.env.SQUARE_ACCESS_TOKEN!,
    environment:
        process.env.SQUARE_ENVIRONMENT === "production"
            ? SquareEnvironment.Production
            : SquareEnvironment.Sandbox,
});

export async function POST(req: NextRequest) {
    try {
        const json = await req.json();
        const { sourceId, lines, tipCents, customer, emailReceipt } = BodySchema.parse(json);

        // --- compute subtotal from SERVER menu ---
        let subtotalCents = 0;

        for (const line of lines) {
            const item = MENU.find((m) => m.id === line.id);
            if (!item) {
                return Response.json({ error: `Invalid menu item: ${line.id}` }, { status: 400 });
            }
            subtotalCents += toCents(item.price) * line.quantity;
        }

        const taxCents = Math.round(subtotalCents * TAX_RATE);

        // ✅ optional: card processing fee (example: 3% + 30¢)
        // Adjust/remove if you don't actually charge this.
        const processingFeeCents = Math.round(subtotalCents * 0.03) + 30;

        // ✅ final total charged
        const totalCents = subtotalCents + taxCents + processingFeeCents + tipCents;

        const idempotencyKey = crypto.randomUUID();
        const locationId = process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID!;

        const buyerEmailAddress =
            emailReceipt && customer.email ? customer.email : undefined;

        const response = await client.payments.create({
            sourceId,
            idempotencyKey,
            amountMoney: {
                amount: BigInt(totalCents),
                currency: "USD",
            },
            locationId,
            buyerEmailAddress,

            note: `Rob's Pizza order — ${customer.name} — ${customer.phone} — subtotal:$${(subtotalCents / 100).toFixed(
                2
            )} tip:$${(tipCents / 100).toFixed(2)}`,
        });

        const payment = response.payment;

        // ✅ Return JSON-safe values
        return Response.json({
            computed: {
                subtotalCents,
                taxCents,
                processingFeeCents,
                tipCents,
                totalCents,
            },
            payment: {
                id: payment?.id ?? null,
                status: payment?.status ?? null,
                receiptNumber: payment?.receiptNumber ?? null,
                receiptUrl: payment?.receiptUrl ?? null,
                createdAt: payment?.createdAt ?? null,
                updatedAt: payment?.updatedAt ?? null,
                amountMoney: payment?.amountMoney
                    ? {
                        amount: payment.amountMoney.amount?.toString?.() ?? null,
                        currency: payment.amountMoney.currency ?? null,
                    }
                    : null,
            },
        });
    } catch (err: unknown) {
        if (err instanceof z.ZodError) {
            return Response.json(
                { error: "Invalid payment request.", details: err.flatten() },
                { status: 400 }
            );
        }

        console.error(err);
        const message = err instanceof Error ? err.message : "Square payment error";
        return Response.json({ error: message }, { status: 500 });
    }
}
