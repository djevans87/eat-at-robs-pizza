// src/lib/menu-utils.ts
import { MENU, MenuItem } from "./menu";

export type GroupedMenu = Record<MenuItem["category"], MenuItem[]>;

export function groupMenuByCategory(): GroupedMenu {
    return MENU.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {} as GroupedMenu);
}
