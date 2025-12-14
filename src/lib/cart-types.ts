// src/lib/cart-types.ts
import type { MenuItem } from "./menu";

export type CartLine = {
    id: string;       // MenuItem id
    name: string;
    price: number;
    quantity: number;
};

export type CartState = {
    lines: CartLine[];
};

export type CartContextValue = CartState & {
    addItem: (item: MenuItem) => void;
    removeItem: (id: string) => void;
    setQuantity: (id: string, quantity: number) => void;
    clear: () => void;
};
