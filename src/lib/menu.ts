// src/lib/menu.ts

// ========== Core Menu Types ==========

export type MenuCategory =
    | "Build Your Own"
    | "Specialty"
    | "Bread"
    | "Subs"
    | "Add-ons"
    | "Salads";

export type MenuItem = {
    id: string;
    name: string;
    desc?: string;
    price: number;
    category: MenuCategory;
};

// ========== Build Your Own Config Types ==========

export type CrustType =
    | "Traditional Hand Tossed"
    | "New York Style"
    | "Detroit Style Square"
    | "Gluten Free";

export type BuildYourOwnBaseId =
    | "cheese"
    | "1-item"
    | "2-item"
    | "3-item"
    | "4-item"
    | "5-item";

export type BuildYourOwnSizeId = "8" | "12" | "14" | "16" | "18";

export type ToppingId =
    | "Pepperoni"
    | "Ham"
    | "Fresh Sausage"
    | "Hamburger"
    | "Bacon"
    | "Mushroom"
    | "Onions"
    | "Green Olives"
    | "Black Olives"
    | "Pineapple"
    | "Banana Peppers"
    | "Anchovies";

// ========== Build Your Own Config Data ==========

export const BUILD_YOUR_OWN_TOPPINGS: ToppingId[] = [
    "Pepperoni",
    "Ham",
    "Fresh Sausage",
    "Hamburger",
    "Bacon",
    "Mushroom",
    "Onions",
    "Green Olives",
    "Black Olives",
    "Pineapple",
    "Banana Peppers",
    "Anchovies",
];

export const BUILD_YOUR_OWN_BASES: {
    id: BuildYourOwnBaseId;
    label: string;
    includedToppings: number;
}[] = [
    { id: "cheese", label: "Cheese Pizza", includedToppings: 0 },
    { id: "1-item", label: "1 Item Pizza", includedToppings: 1 },
    { id: "2-item", label: "2 Item Pizza", includedToppings: 2 },
    { id: "3-item", label: "3 Item Pizza", includedToppings: 3 },
    { id: "4-item", label: "4 Item Pizza", includedToppings: 4 },
    { id: "5-item", label: "5 Item Pizza", includedToppings: 5 },
];

export const BUILD_YOUR_OWN_SIZES: {
    id: BuildYourOwnSizeId;
    label: string;
}[] = [
    { id: "8", label: 'Personal 8"' },
    { id: "12", label: 'Small 12"' },
    { id: "14", label: 'Medium 14"' },
    { id: "16", label: 'Large 16"' },
    { id: "18", label: 'XLarge 18"' },
];

export const BUILD_YOUR_OWN_CRUSTS: CrustType[] = [
    "Traditional Hand Tossed",
    "New York Style",
    "Detroit Style Square",
    "Gluten Free",
];

// Base price table for build-your-own pizzas
export const BUILD_YOUR_OWN_PRICES: Record<
    BuildYourOwnBaseId,
    Record<BuildYourOwnSizeId, number>
> = {
    cheese: {
        "8": 6.25,
        "12": 11.9,
        "14": 14.55,
        "16": 16.8,
        "18": 22.0,
    },
    "1-item": {
        "8": 6.65,
        "12": 12.95,
        "14": 15.45,
        "16": 18.8,
        "18": 24.6,
    },
    "2-item": {
        "8": 7.5,
        "12": 13.6,
        "14": 17.1,
        "16": 20.9,
        "18": 26.15,
    },
    "3-item": {
        "8": 8.1,
        "12": 14.8,
        "14": 18.85,
        "16": 22.7,
        "18": 27.75,
    },
    "4-item": {
        "8": 8.6,
        "12": 15.6,
        "14": 19.95,
        "16": 24.75,
        "18": 29.45,
    },
    "5-item": {
        "8": 8.85,
        "12": 17.0,
        "14": 21.65,
        "16": 27.3,
        "18": 31.8,
    },
};

/**
 * Crust → which sizes are allowed in the BYO modal
 *
 * - Traditional: all 5 sizes
 * - New York Style: only 16"
 * - Detroit Style Square: only Small & Large (we map to 12" & 16")
 * - Gluten Free: one size (mapped to 12")
 */
export const BUILD_YOUR_OWN_CRUST_SIZE_LIMITS: Record<
    CrustType,
    BuildYourOwnSizeId[]
> = {
    "Traditional Hand Tossed": ["8", "12", "14", "16", "18"],
    "New York Style": ["16"],
    "Detroit Style Square": ["12", "16"],
    "Gluten Free": ["12"],
};

/**
 * Crust → which base/topping-count options are allowed
 *
 * - Traditional: Cheese, 1–5 item
 * - New York Style: Cheese, 1–3 item
 * - Detroit Style Square: 1–5 item
 * - Gluten Free: 1–5 item
 */
export const BUILD_YOUR_OWN_CRUST_BASE_LIMITS: Record<
    CrustType,
    BuildYourOwnBaseId[]
> = {
    "Traditional Hand Tossed": [
        "cheese",
        "1-item",
        "2-item",
        "3-item",
        "4-item",
        "5-item",
    ],
    "New York Style": ["cheese", "1-item", "2-item", "3-item"],
    "Detroit Style Square": ["1-item", "2-item", "3-item", "4-item", "5-item"],
    "Gluten Free": ["1-item", "2-item", "3-item", "4-item", "5-item"],
};

// ========== Specialty Pizza Config ==========

export type SpecialtyPizzaId =
    | "veggie"
    | "hawaiian"
    | "deluxe"
    | "meat-lovers"
    | "chicken-alfredo"
    | "bbq-chicken"
    | "salad"
    | "blt";

export type SpecialtySizeId = "8" | "12" | "14" | "16" | "18";

export const SPECIALTY_ALLOWED_SIZES: SpecialtySizeId[] = [
    "8",
    "12",
    "14",
    "16",
    "18",
];

export const SPECIALTY_PIZZAS: {
    id: SpecialtyPizzaId;
    label: string;
}[] = [
    { id: "veggie", label: "Veggie" },
    { id: "hawaiian", label: "Hawaiian" },
    { id: "deluxe", label: "Deluxe" },
    { id: "meat-lovers", label: "Meat Lovers" },
    { id: "chicken-alfredo", label: "Chicken Alfredo" },
    { id: "bbq-chicken", label: "BBQ Chicken" },
    { id: "salad", label: "Salad Pizza" },
    { id: "blt", label: "BLT" },
];

// Prices for specialty pizzas by type + size
// Veggie, Salad, BLT, Hawaiian:
//   8": 8.05
//   12": 14.80
//   14": 18.85
//   16": 23.35
//   18": 27.75
// Deluxe, Meat Lovers, Chicken Alfredo, BBQ Chicken:
//   8": 8.85
//   12": 15.80
//   14": 21.65
//   16": 27.30
//   18": 31.80
export const SPECIALTY_PRICES: Record<
    SpecialtyPizzaId,
    Partial<Record<SpecialtySizeId, number>>
> = {
    veggie: {
        "8": 8.05,
        "12": 14.8,
        "14": 18.85,
        "16": 23.35,
        "18": 27.75,
    },
    salad: {
        "8": 8.05,
        "12": 14.8,
        "14": 18.85,
        "16": 23.35,
        "18": 27.75,
    },
    blt: {
        "8": 8.05,
        "12": 14.8,
        "14": 18.85,
        "16": 23.35,
        "18": 27.75,
    },
    hawaiian: {
        "8": 8.05,
        "12": 14.8,
        "14": 18.85,
        "16": 23.35,
        "18": 27.75,
    },
    deluxe: {
        "8": 8.85,
        "12": 15.8,
        "14": 21.65,
        "16": 27.3,
        "18": 31.8,
    },
    "meat-lovers": {
        "8": 8.85,
        "12": 15.8,
        "14": 21.65,
        "16": 27.3,
        "18": 31.8,
    },
    "chicken-alfredo": {
        "8": 8.85,
        "12": 15.8,
        "14": 21.65,
        "16": 27.3,
        "18": 31.8,
    },
    "bbq-chicken": {
        "8": 8.85,
        "12": 15.8,
        "14": 21.65,
        "16": 27.3,
        "18": 31.8,
    },
};

// ========== Flat MENU Array (for listing/grouping) ==========

export const MENU: MenuItem[] = [
    // --- Build Your Own (round) ---
    { id: "cheese-pizza-personal-8", name: "Cheese Pizza (Personal 8\")", desc: "", price: 6.25, category: "Build Your Own" },
    { id: "cheese-pizza-small-12", name: "Cheese Pizza (Small 12\")", desc: "", price: 11.90, category: "Build Your Own" },
    { id: "cheese-pizza-medium-14", name: "Cheese Pizza (Medium 14\")", desc: "", price: 14.55, category: "Build Your Own" },
    { id: "cheese-pizza-large-16", name: "Cheese Pizza (Large 16\")", desc: "", price: 16.80, category: "Build Your Own" },
    { id: "cheese-pizza-xlarge-18", name: "Cheese Pizza (XLarge 18\")", desc: "", price: 22.00, category: "Build Your Own" },

    { id: "1-item-pizza-personal-8", name: "1 Item Pizza (Personal 8\")", desc: "", price: 6.65, category: "Build Your Own" },
    { id: "1-item-pizza-small-12", name: "1 Item Pizza (Small 12\")", desc: "", price: 12.95, category: "Build Your Own" },
    { id: "1-item-pizza-medium-14", name: "1 Item Pizza (Medium 14\")", desc: "", price: 15.45, category: "Build Your Own" },
    { id: "1-item-pizza-large-16", name: "1 Item Pizza (Large 16\")", desc: "", price: 18.80, category: "Build Your Own" },
    { id: "1-item-pizza-xlarge-18", name: "1 Item Pizza (XLarge 18\")", desc: "", price: 24.60, category: "Build Your Own" },

    { id: "2-item-pizza-personal-8", name: "2 Item Pizza (Personal 8\")", desc: "", price: 7.50, category: "Build Your Own" },
    { id: "2-item-pizza-small-12", name: "2 Item Pizza (Small 12\")", desc: "", price: 13.60, category: "Build Your Own" },
    { id: "2-item-pizza-medium-14", name: "2 Item Pizza (Medium 14\")", desc: "", price: 17.10, category: "Build Your Own" },
    { id: "2-item-pizza-large-16", name: "2 Item Pizza (Large 16\")", desc: "", price: 20.90, category: "Build Your Own" },
    { id: "2-item-pizza-xlarge-18", name: "2 Item Pizza (XLarge 18\")", desc: "", price: 26.15, category: "Build Your Own" },

    { id: "3-item-pizza-personal-8", name: "3 Item Pizza (Personal 8\")", desc: "", price: 8.10, category: "Build Your Own" },
    { id: "3-item-pizza-small-12", name: "3 Item Pizza (Small 12\")", desc: "", price: 14.80, category: "Build Your Own" },
    { id: "3-item-pizza-medium-14", name: "3 Item Pizza (Medium 14\")", desc: "", price: 18.85, category: "Build Your Own" },
    { id: "3-item-pizza-large-16", name: "3 Item Pizza (Large 16\")", desc: "", price: 22.70, category: "Build Your Own" },
    { id: "3-item-pizza-xlarge-18", name: "3 Item Pizza (XLarge 18\")", desc: "", price: 27.75, category: "Build Your Own" },

    { id: "4-item-pizza-personal-8", name: "4 Item Pizza (Personal 8\")", desc: "", price: 8.60, category: "Build Your Own" },
    { id: "4-item-pizza-small-12", name: "4 Item Pizza (Small 12\")", desc: "", price: 15.60, category: "Build Your Own" },
    { id: "4-item-pizza-medium-14", name: "4 Item Pizza (Medium 14\")", desc: "", price: 19.95, category: "Build Your Own" },
    { id: "4-item-pizza-large-16", name: "4 Item Pizza (Large 16\")", desc: "", price: 24.75, category: "Build Your Own" },
    { id: "4-item-pizza-xlarge-18", name: "4 Item Pizza (XLarge 18\")", desc: "", price: 29.45, category: "Build Your Own" },

    { id: "5-item-pizza-personal-8", name: "5 Item Pizza (Personal 8\")", desc: "", price: 8.85, category: "Build Your Own" },
    { id: "5-item-pizza-small-12", name: "5 Item Pizza (Small 12\")", desc: "", price: 17.00, category: "Build Your Own" },
    { id: "5-item-pizza-medium-14", name: "5 Item Pizza (Medium 14\")", desc: "", price: 21.65, category: "Build Your Own" },
    { id: "5-item-pizza-large-16", name: "5 Item Pizza (Large 16\")", desc: "", price: 27.30, category: "Build Your Own" },
    { id: "5-item-pizza-xlarge-18", name: "5 Item Pizza (XLarge 18\")", desc: "", price: 31.80, category: "Build Your Own" },

    // --- Pizza Pockets ---
    { id: "cheese-pizza-pocket-personal-8", name: "Cheese Pizza Pocket (Personal 8\")", desc: "", price: 4.65, category: "Build Your Own" },
    { id: "cheese-pizza-pocket-small-12", name: "Cheese Pizza Pocket (Small 12\")", desc: "", price: 8.20, category: "Build Your Own" },
    { id: "cheese-pizza-pocket-medium-14", name: "Cheese Pizza Pocket (Medium 14\")", desc: "", price: 9.15, category: "Build Your Own" },
    { id: "cheese-pizza-pocket-large-16", name: "Cheese Pizza Pocket (Large 16\")", desc: "", price: 11.20, category: "Build Your Own" },
    { id: "cheese-pizza-pocket-xlarge-18", name: "Cheese Pizza Pocket (XLarge 18\")", desc: "", price: 14.40, category: "Build Your Own" },

    { id: "1-item-pizza-pocket-personal-8", name: "1 Item Pizza Pocket (Personal 8\")", desc: "", price: 5.10, category: "Build Your Own" },
    { id: "1-item-pizza-pocket-small-12", name: "1 Item Pizza Pocket (Small 12\")", desc: "", price: 9.25, category: "Build Your Own" },
    { id: "1-item-pizza-pocket-medium-14", name: "1 Item Pizza Pocket (Medium 14\")", desc: "", price: 10.10, category: "Build Your Own" },
    { id: "1-item-pizza-pocket-large-16", name: "1 Item Pizza Pocket (Large 16\")", desc: "", price: 13.45, category: "Build Your Own" },
    { id: "1-item-pizza-pocket-xlarge-18", name: "1 Item Pizza Pocket (XLarge 18\")", desc: "", price: 15.60, category: "Build Your Own" },

    { id: "2-item-pizza-pocket-personal-8", name: "2 Item Pizza Pocket (Personal 8\")", desc: "", price: 6.25, category: "Build Your Own" },
    { id: "2-item-pizza-pocket-small-12", name: "2 Item Pizza Pocket (Small 12\")", desc: "", price: 9.80, category: "Build Your Own" },
    { id: "2-item-pizza-pocket-medium-14", name: "2 Item Pizza Pocket (Medium 14\")", desc: "", price: 11.25, category: "Build Your Own" },
    { id: "2-item-pizza-pocket-large-16", name: "2 Item Pizza Pocket (Large 16\")", desc: "", price: 14.85, category: "Build Your Own" },
    { id: "2-item-pizza-pocket-xlarge-18", name: "2 Item Pizza Pocket (XLarge 18\")", desc: "", price: 17.90, category: "Build Your Own" },

    { id: "3-item-pizza-pocket-personal-8", name: "3 Item Pizza Pocket (Personal 8\")", desc: "", price: 6.60, category: "Build Your Own" },
    { id: "3-item-pizza-pocket-small-12", name: "3 Item Pizza Pocket (Small 12\")", desc: "", price: 10.60, category: "Build Your Own" },
    { id: "3-item-pizza-pocket-medium-14", name: "3 Item Pizza Pocket (Medium 14\")", desc: "", price: 13.00, category: "Build Your Own" },
    { id: "3-item-pizza-pocket-large-16", name: "3 Item Pizza Pocket (Large 16\")", desc: "", price: 15.85, category: "Build Your Own" },
    { id: "3-item-pizza-pocket-xlarge-18", name: "3 Item Pizza Pocket (XLarge 18\")", desc: "", price: 18.65, category: "Build Your Own" },

    { id: "4-item-pizza-pocket-personal-8", name: "4 Item Pizza Pocket (Personal 8\")", desc: "", price: 7.30, category: "Build Your Own" },
    { id: "4-item-pizza-pocket-small-12", name: "4 Item Pizza Pocket (Small 12\")", desc: "", price: 11.50, category: "Build Your Own" },
    { id: "4-item-pizza-pocket-medium-14", name: "4 Item Pizza Pocket (Medium 14\")", desc: "", price: 14.05, category: "Build Your Own" },
    { id: "4-item-pizza-pocket-large-16", name: "4 Item Pizza Pocket (Large 16\")", desc: "", price: 16.15, category: "Build Your Own" },
    { id: "4-item-pizza-pocket-xlarge-18", name: "4 Item Pizza Pocket (XLarge 18\")", desc: "", price: 19.40, category: "Build Your Own" },

    { id: "5-item-pizza-pocket-personal-8", name: "5 Item Pizza Pocket (Personal 8\")", desc: "", price: 7.60, category: "Build Your Own" },
    { id: "5-item-pizza-pocket-small-12", name: "5 Item Pizza Pocket (Small 12\")", desc: "", price: 12.70, category: "Build Your Own" },
    { id: "5-item-pizza-pocket-medium-14", name: "5 Item Pizza Pocket (Medium 14\")", desc: "", price: 14.85, category: "Build Your Own" },
    { id: "5-item-pizza-pocket-large-16", name: "5 Item Pizza Pocket (Large 16\")", desc: "", price: 17.60, category: "Build Your Own" },
    { id: "5-item-pizza-pocket-xlarge-18", name: "5 Item Pizza Pocket (XLarge 18\")", desc: "", price: 20.95, category: "Build Your Own" },

    // --- Specialty Pizzas ---

    // Veggie: 8,12,14,16,18
    { id: "veggie-8", name: "Veggie (8\")", desc: "", price: 8.05, category: "Specialty" },
    { id: "veggie-12", name: "Veggie (12\")", desc: "", price: 14.80, category: "Specialty" },
    { id: "veggie-14", name: "Veggie (14\")", desc: "", price: 18.85, category: "Specialty" },
    { id: "veggie-16", name: "Veggie (16\")", desc: "", price: 23.35, category: "Specialty" },
    { id: "veggie-18", name: "Veggie (18\")", desc: "", price: 27.75, category: "Specialty" },

    // Salad Pizza: 8,12,14,16,18
    { id: "salad-pizza-8", name: "Salad Pizza (8\")", desc: "", price: 8.05, category: "Specialty" },
    { id: "salad-pizza-12", name: "Salad Pizza (12\")", desc: "", price: 14.80, category: "Specialty" },
    { id: "salad-pizza-14", name: "Salad Pizza (14\")", desc: "", price: 18.85, category: "Specialty" },
    { id: "salad-pizza-16", name: "Salad Pizza (16\")", desc: "", price: 23.35, category: "Specialty" },
    { id: "salad-pizza-18", name: "Salad Pizza (18\")", desc: "", price: 27.75, category: "Specialty" },

    // BLT: 8,12,14,16,18
    { id: "blt-8", name: "BLT (8\")", desc: "", price: 8.05, category: "Specialty" },
    { id: "blt-12", name: "BLT (12\")", desc: "", price: 14.80, category: "Specialty" },
    { id: "blt-14", name: "BLT (14\")", desc: "", price: 18.85, category: "Specialty" },
    { id: "blt-16", name: "BLT (16\")", desc: "", price: 23.35, category: "Specialty" },
    { id: "blt-18", name: "BLT (18\")", desc: "", price: 27.75, category: "Specialty" },

    // Hawaiian: 8,12,14,16,18
    { id: "hawaiian-8", name: "Hawaiian (8\")", desc: "", price: 8.05, category: "Specialty" },
    { id: "hawaiian-12", name: "Hawaiian (12\")", desc: "", price: 14.80, category: "Specialty" },
    { id: "hawaiian-14", name: "Hawaiian (14\")", desc: "", price: 18.85, category: "Specialty" },
    { id: "hawaiian-16", name: "Hawaiian (16\")", desc: "", price: 23.35, category: "Specialty" },
    { id: "hawaiian-18", name: "Hawaiian (18\")", desc: "", price: 27.75, category: "Specialty" },

    // Deluxe: 8,12,14,16,18
    { id: "deluxe-8", name: "Deluxe (8\")", desc: "", price: 8.85, category: "Specialty" },
    { id: "deluxe-12", name: "Deluxe (12\")", desc: "", price: 15.80, category: "Specialty" },
    { id: "deluxe-14", name: "Deluxe (14\")", desc: "", price: 21.65, category: "Specialty" },
    { id: "deluxe-16", name: "Deluxe (16\")", desc: "", price: 27.30, category: "Specialty" },
    { id: "deluxe-18", name: "Deluxe (18\")", desc: "", price: 31.80, category: "Specialty" },

    // Meat Lovers: 8,12,14,16,18
    { id: "meat-lovers-8", name: "Meat Lovers (8\")", desc: "", price: 8.85, category: "Specialty" },
    { id: "meat-lovers-12", name: "Meat Lovers (12\")", desc: "", price: 15.80, category: "Specialty" },
    { id: "meat-lovers-14", name: "Meat Lovers (14\")", desc: "", price: 21.65, category: "Specialty" },
    { id: "meat-lovers-16", name: "Meat Lovers (16\")", desc: "", price: 27.30, category: "Specialty" },
    { id: "meat-lovers-18", name: "Meat Lovers (18\")", desc: "", price: 31.80, category: "Specialty" },

    // Chicken Alfredo: 8,12,14,16,18
    { id: "chicken-alfredo-8", name: "Chicken Alfredo (8\")", desc: "", price: 8.85, category: "Specialty" },
    { id: "chicken-alfredo-12", name: "Chicken Alfredo (12\")", desc: "", price: 15.80, category: "Specialty" },
    { id: "chicken-alfredo-14", name: "Chicken Alfredo (14\")", desc: "", price: 21.65, category: "Specialty" },
    { id: "chicken-alfredo-16", name: "Chicken Alfredo (16\")", desc: "", price: 27.30, category: "Specialty" },
    { id: "chicken-alfredo-18", name: "Chicken Alfredo (18\")", desc: "", price: 31.80, category: "Specialty" },

    // BBQ Chicken: 8,12,14,16,18
    { id: "bbq-chicken-8", name: "BBQ Chicken (8\")", desc: "", price: 8.85, category: "Specialty" },
    { id: "bbq-chicken-12", name: "BBQ Chicken (12\")", desc: "", price: 15.80, category: "Specialty" },
    { id: "bbq-chicken-14", name: "BBQ Chicken (14\")", desc: "", price: 21.65, category: "Specialty" },
    { id: "bbq-chicken-16", name: "BBQ Chicken (16\")", desc: "", price: 27.30, category: "Specialty" },
    { id: "bbq-chicken-18", name: "BBQ Chicken (18\")", desc: "", price: 31.80, category: "Specialty" },

    // New York Style - still a single 18" entry in flat menu
    { id: "new-york-style-18", name: "New York Style (18\")", desc: "", price: 31.80, category: "Specialty" },

    // --- Detroit Style Pizzas ---
    { id: "detroit-style-pizza-small-1-item", name: "Detroit Style Pizza (Small 1 Item)", desc: "Square thick crust w/ mozzarella & sauce on top", price: 11.90, category: "Build Your Own" },
    { id: "detroit-style-pizza-small-2-items", name: "Detroit Style Pizza (Small 2 Items)", desc: "", price: 12.95, category: "Build Your Own" },
    { id: "detroit-style-pizza-small-3-items", name: "Detroit Style Pizza (Small 3 Items)", desc: "", price: 13.60, category: "Build Your Own" },
    { id: "detroit-style-pizza-small-4-items", name: "Detroit Style Pizza (Small 4 Items)", desc: "", price: 14.80, category: "Build Your Own" },
    { id: "detroit-style-pizza-small-5-items", name: "Detroit Style Pizza (Small 5 Items)", desc: "", price: 15.60, category: "Build Your Own" },
    { id: "detroit-style-pizza-small-6-items", name: "Detroit Style Pizza (Small 6 Items)", desc: "", price: 17.00, category: "Build Your Own" },

    { id: "detroit-style-pizza-large-1-item", name: "Detroit Style Pizza (Large 1 Item)", desc: "", price: 14.55, category: "Build Your Own" },
    { id: "detroit-style-pizza-large-2-items", name: "Detroit Style Pizza (Large 2 Items)", desc: "", price: 15.45, category: "Build Your Own" },
    { id: "detroit-style-pizza-large-3-items", name: "Detroit Style Pizza (Large 3 Items)", desc: "", price: 17.10, category: "Build Your Own" },
    { id: "detroit-style-pizza-large-4-items", name: "Detroit Style Pizza (Large 4 Items)", desc: "", price: 18.85, category: "Build Your Own" },
    { id: "detroit-style-pizza-large-5-items", name: "Detroit Style Pizza (Large 5 Items)", desc: "", price: 19.95, category: "Build Your Own" },
    { id: "detroit-style-pizza-large-6-items", name: "Detroit Style Pizza (Large 6 Items)", desc: "", price: 21.65, category: "Build Your Own" },

    // --- Gluten Free ---
    { id: "pizza-gluten-free-small", name: "Pizza (Gluten Free Small)", desc: "", price: 9.00, category: "Build Your Own" },
    { id: "pizza-gluten-free-medium", name: "Pizza (Gluten Free Medium)", desc: "", price: 9.80, category: "Build Your Own" },
    { id: "pizza-gluten-free-large", name: "Pizza (Gluten Free Large)", desc: "", price: 10.95, category: "Build Your Own" },
    { id: "pizza-gluten-free-xl", name: "Pizza (Gluten Free XL)", desc: "", price: 12.05, category: "Build Your Own" },

    // --- Subs ---
    { id: "blt-sub-12", name: "BLT Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "ham-cheese-sub-12", name: "Ham & Cheese Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "chicken-bacon-ranch-sub-12", name: "Chicken-Bacon-Ranch Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "pizza-sub-12", name: "Pizza Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "veggie-sub-12", name: "Veggie Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "turkey-club-sub-12", name: "Turkey Club Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "italian-sub-12", name: "Italian Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "meatball-sub-12", name: "Meatball Sub (12\")", desc: "", price: 11.50, category: "Subs" },
    { id: "chicken-parmesan-sub-12", name: "Chicken Parmesan Sub (12\")", desc: "", price: 11.50, category: "Subs" },

    // --- Bread & Sides ---
    { id: "breadsticks-half", name: "Breadsticks (Half)", desc: "Half Order", price: 4.75, category: "Bread" },
    { id: "breadsticks-full", name: "Breadsticks (Full)", desc: "Full Order", price: 8.20, category: "Bread" },
    { id: "bread-bites-regular", name: "Bread Bites (Regular)", desc: "", price: 8.70, category: "Bread" },
    { id: "pickle-stix-regular", name: "Pickle Stix (Regular)", desc: "", price: 10.00, category: "Bread" },
    { id: "cheese-stuffed-breadstix-regular", name: "Cheese Stuffed Breadstix (Regular)", desc: "", price: 10.00, category: "Bread" },

    { id: "cheesestix-medium", name: "Cheesestix (Medium)", desc: "", price: 14.70, category: "Bread" },
    { id: "cheesestix-large", name: "Cheesestix (Large)", desc: "", price: 17.05, category: "Bread" },
    { id: "cheesestix-xlarge", name: "Cheesestix (XLarge)", desc: "", price: 20.25, category: "Bread" },

    { id: "bacon-ranch-stix-medium", name: "Bacon Ranch Stix (Medium)", desc: "", price: 18.55, category: "Bread" },
    { id: "bacon-ranch-stix-large", name: "Bacon Ranch Stix (Large)", desc: "", price: 22.25, category: "Bread" },
    { id: "bacon-ranch-stix-xlarge", name: "Bacon Ranch Stix (XLarge)", desc: "", price: 25.25, category: "Bread" },

    // --- Add-ons: Wings, Desserts, Drinks, Sauces ---
    { id: "boneless-wings-6-piece", name: "Boneless Wings (6 Piece)", desc: "", price: 6.50, category: "Add-ons" },
    { id: "boneless-wings-12-piece", name: "Boneless Wings (12 Piece)", desc: "", price: 9.50, category: "Add-ons" },
    { id: "boneless-wings-20-piece", name: "Boneless Wings (20 Piece)", desc: "", price: 16.95, category: "Add-ons" },

    { id: "cinnastix-regular", name: "Cinnastix (Regular)", desc: "Drizzled with vanilla frosting", price: 6.10, category: "Add-ons" },

    { id: "12oz-can-each", name: "12oz Can (Each)", desc: "", price: 1.25, category: "Add-ons" },
    { id: "2-liter-each", name: "2 Liter (Each)", desc: "", price: 4.00, category: "Add-ons" },
    { id: "bottled-water-each", name: "Bottled Water (Each)", desc: "", price: 0.75, category: "Add-ons" },

    { id: "ranch-cup-each", name: "Ranch Cup (Each)", desc: "", price: 1.10, category: "Add-ons" },
    { id: "pizza-sauce-cup-each", name: "Pizza Sauce Cup (Each)", desc: "", price: 1.10, category: "Add-ons" },
    { id: "garlic-butter-cup-each", name: "Garlic Butter Cup (Each)", desc: "", price: 1.10, category: "Add-ons" },
    { id: "cheese-dip-each", name: "Cheese Dip (Each)", desc: "", price: 1.70, category: "Add-ons" },
    { id: "house-made-ranch-each", name: "House Made Ranch (Each)", desc: "", price: 1.25, category: "Add-ons" },
];

export const TAX_RATE = 0.06;
