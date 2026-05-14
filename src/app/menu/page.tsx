// src/app/menu/page.tsx
import BuildYourOwnGrid from "@/components/BuildYourOwnGrid";
import SpecialtyGrid from "@/components/SpecialtyGrid";
import MenuSectionList from "@/components/MenuSectionList";
import { groupMenuByCategory } from "@/lib/menu-utils";

// Keep your existing section payment
const SECTION_ORDER: {
    key: keyof ReturnType<typeof groupMenuByCategory>;
    id: string;
    title: string;
}[] = [
    { key: "Build Your Own", id: "build-your-own", title: "Build Your Own" },
    { key: "Specialty", id: "specialty", title: "Specialty Pizzas" },
    { key: "Bread", id: "bread", title: "Bread & Sides" },
    { key: "Subs", id: "subs", title: "Subs" },
    { key: "Add-ons", id: "addons", title: "Add-ons & Drinks" },
    { key: "Salads", id: "salads", title: "Salads" },
];

export const metadata = {
    title: "Rob's Pizza | Full Menu",
    description:
        "View the full Rob's Pizza menu: build your own pies, specialty pizzas, subs, salads, and more.",
};

export default function MenuPage() {
    const grouped = groupMenuByCategory();

    return (
        <section className="mx-auto max-w-6xl px-4 py-10 space-y-10">
            <header className="mb-4 text-center">
                <h1 className="text-3xl font-extrabold text-[var(--foreground)]">
                    Our Menu
                </h1>
                <p className="mt-2 text-sm text-[var(--muted)]">
                    Prices and availability subject to change. Call (517) 851-8402 for
                    current specials.
                </p>
            </header>

            {SECTION_ORDER.map(({ key, id, title }) => {
                // Build Your Own section: custom grid + modal
                if (key === "Build Your Own") {
                    return (
                        <section key={id} id={id} className="scroll-mt-28">
                            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-3 border-b border-[var(--border)] pb-1">
                                {title}
                            </h2>
                            <p className="text-xs text-[var(--muted)] mb-3 max-w-xl">
                                Start with cheese, then choose your crust, size, and toppings.
                                Toppings beyond the included amount are just $0.50 each.
                            </p>
                            <BuildYourOwnGrid />
                        </section>
                    );
                }

                // Specialty section: custom grid + size modal
                if (key === "Specialty") {
                    return (
                        <section key={id} id={id} className="scroll-mt-28">
                            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-3 border-b border-[var(--border)] pb-1">
                                {title}
                            </h2>
                            <p className="text-xs text-[var(--muted)] mb-3 max-w-xl">
                                House favorites like Veggie, Deluxe, Meat Lovers, BLT, BBQ
                                Chicken, and more. Choose your size, then add to your order.
                            </p>
                            <SpecialtyGrid />
                        </section>
                    );
                }

                // All other sections (Bread, Subs, Add-ons, Salads) use MenuSectionList with Add buttons
                const items = grouped[key] ?? [];
                if (!items.length) return null;

// Determine image per category
                let imageSrc: string | undefined;
                let imageAlt: string | undefined;

                if (key === "Bread") {
                    imageSrc = "/images/hero-pizza-2.jpg";
                    imageAlt = "Bread & sides";
                }
                if (key === "Subs") {
                    imageSrc = "/images/menu-subs.png";
                    imageAlt = "Subs";
                }
                if (key === "Add-ons") {
                    imageSrc = "/images/menu-addons.png"; // adjust to your actual file
                    imageAlt = "Add-ons & drinks";
                }

                return (
                    <MenuSectionList
                        key={id}
                        title={title}        // ← the header label
                        items={items}
                        imageSrc={imageSrc}  // ← only shown when closed
                        imageAlt={imageAlt}
                    />
                );
            })}
        </section>
    );
}
