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
import type {
    CartLine,
    CartState,
    CartContextValue,
} from "@/lib/cart-types";

const STORAGE_KEY = "robspizza-cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [lines, setLines] = useState<CartLine[]>([]);

    // --- Load from localStorage on first mount ---
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed: CartState = JSON.parse(saved);
                setLines(parsed.lines);
            }
        } catch (err) {
            console.error("Failed to load cart:", err);
        }
    }, []);

    // --- Save to localStorage whenever cart changes ---
    useEffect(() => {
        try {
            const state: CartState = { lines };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
            console.error("Failed to save cart:", err);
        }
    }, [lines]);

    // --- Add item ---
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
            if (quantity <= 0) {
                return prev.filter((line) => line.id !== id);
            }
            return prev.map((line) =>
                line.id === id ? { ...line, quantity } : line
            );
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

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return ctx;
}
