"use client";

import Image from "next/image";
import Link from "next/link";

const MENU_SECTIONS = [
    { key: "build-your-own", label: "BUILD YOUR OWN", image: "/images/menu-build-your-own.png" },
    { key: "specialty", label: "SPECIALTY", image: "/images/menu-specialty.png" },
    { key: "bread", label: "BREAD", image: "/images/menu-bread.png" },
    { key: "subs", label: "SUBS", image: "/images/menu-subs.png" },
    { key: "addons", label: "ADD-ONS", image: "/images/menu-addons.png" },
    { key: "salads", label: "SALADS", image: "/images/menu-salads.png" },
];

export default function HomeMenuGrid() {
    return (
        <section id="menu-grid" className="bg-[var(--background)] py-10 sm:py-14">
            <div className="mx-auto max-w-6xl px-4">
                {/* HUGE logo centered above menu grid */}
                <div className="flex flex-col items-center gap-4">

                    <h2 className="text-center text-3xl sm:text-4xl font-extrabold tracking-wide text-[var(--orange)]">
                        OUR MENU
                    </h2>
                </div>

                {/* Menu Grid */}
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {MENU_SECTIONS.map((section) => (
                        <Link
                            key={section.key}
                            href={`/menu#${section.key}`}
                            className="group block overflow-hidden border-2 border-black bg-black"
                        >
                            <div className="relative h-24 sm:h-28 md:h-32 lg:h-36 w-full">
                                <Image
                                    src={section.image}
                                    alt={section.label}
                                    fill
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-4">
                  <span className="text-lg sm:text-xl font-extrabold tracking-wide text-white">
                    {section.label}
                  </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
