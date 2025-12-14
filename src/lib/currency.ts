export const toCents = (amount: number) => Math.round(amount * 100);
export const formatMoney = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
