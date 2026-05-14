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

export function CartProvider({ children }: { children: ReactNode }) {
    const [lines, setLines] = useState<CartLine[]>([]);

    // Load cart from localStorage after hydration
    useEffect(() => {
        if (typeof window !== "undefined") {
            try {
                const saved = window.localStorage.getItem(STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved) as CartState;
                    if (parsed && Array.isArray(parsed.lines)) {
                        setLines(parsed.lines); // eslint-disable-line react-hooks/set-state-in-effect
                    }
                }
            } catch (err) {
                console.error("Failed to load cart:", err);
            }
        }
    }, []);

    // Save to localStorage whenever cart changes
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
