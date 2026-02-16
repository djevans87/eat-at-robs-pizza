// src/context/CartContext.tsx
"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";
import type { MenuItem } from "@/lib/menu";
import type { CartLine, CartState, CartContextValue } from "@/lib/cart-types";

const STORAGE_KEY = "robspizza-cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCartLines(): CartLine[] {
    // ✅ must guard because Next.js can render on server too
    if (typeof window === "undefined") return [];

    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) return [];
        const parsed = JSON.parse(saved) as CartState;

        // basic shape safety
        if (!parsed || !Array.isArray(parsed.lines)) return [];
        return parsed.lines;
    } catch (err) {
        console.error("Failed to load cart:", err);
        return [];
    }
}

export function CartProvider({ children }: { children: ReactNode }) {
    // ✅ load once, no setState-in-effect needed
    const [lines, setLines] = useState<CartLine[]>(loadInitialCartLines);

    // --- Save to localStorage whenever cart changes ---
    useEffect(() => {
        try {
            const state: CartState = { lines };
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
            console.error("Failed to save cart:", err);
        }
    }, [lines]);

    const addItem = (item: MenuItem, quantity: number = 1) => {
        setLines((prev) => {
            const existing = prev.find((line) => line.id === item.id);

            if (existing) {
                return prev.map((line) =>
                    line.id === item.id
                        ? { ...line, quantity: line.quantity + quantity }
                        : line
                );
            }

            return [
                ...prev,
                {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity,
                },
            ];
        });
    };

    const removeItem = (id: string) => {
        setLines((prev) => prev.filter((line) => line.id !== id));
    };

    const setQuantity = (id: string, quantity: number) => {
        setLines((prev) => {
            if (quantity <= 0) return prev.filter((line) => line.id !== id);
            return prev.map((line) => (line.id === id ? { ...line, quantity } : line));
        });
    };

    const clear = () => setLines([]);

    const value: CartContextValue = {
        lines,
        addItem,
        removeItem,
        setQuantity,
        clear,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within a CartProvider");
    return ctx;
}
