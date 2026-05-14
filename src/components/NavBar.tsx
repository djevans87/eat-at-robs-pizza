"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const { lines } = useCart();

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
        { href: "/menu", label: "Menu" },
    ];

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur">
                <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 gap-6">

                    {/* === Left: Big Inline Logo === */}
                    <Link href="/" className="flex items-center shrink-0">
                        <div className="relative h-[192px] w-[192px] sm:h-[212px] sm:w-[212px] lg:h-[232px] lg:w-[232px]">
                            <Image
                                src="/images/Robs-Pizza-Logo-2025.png"
                                alt="Rob's Pizza"
                                fill
                                priority
                                className="object-contain"
                            />
                        </div>
                    </Link>

                    {/* === Right: Nav + Cart + Hamburger === */}
                    <div className="flex items-center gap-4 ml-auto">
                        {/* Desktop nav */}
                        <div className="hidden items-center gap-6 text-sm font-medium md:flex">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-[var(--muted)] hover:text-[var(--foreground)] transition"
                                >
                                    {link.label}
                                </Link>
                            ))}

                            <Link
                                href="/payment"
                                className="inline-block rounded-lg border px-5 py-3 font-semibold"
                            >
                                Pay Now
                            </Link>
                        </div>

                        {/* Cart Button */}
                        <button
                            onClick={() => setDrawerOpen(true)}
                            className="relative rounded-full border px-4 py-2 text-sm font-semibold hover:bg-white/5 transition"
                        >
                            Cart
                            {lines.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--orange)] text-xs font-bold text-white">
                  {lines.length}
                </span>
                            )}
                        </button>

                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setOpen(!open)}
                            className={`md:hidden p-3 rounded-full bg-[var(--orange)] text-[var(--background)] hover:bg-[var(--orange-hover)] transition-transform ${
                                open ? "rotate-90" : ""
                            }`}
                            aria-label={open ? "Close menu" : "Open menu"}
                        >
                            {open ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </nav>

                {/* === Mobile Dropdown === */}
                {open && (
                    <div className="border-t border-[var(--border)] bg-[var(--surface)] md:hidden">
                        <div className="flex flex-col gap-2 px-6 py-3 text-sm font-medium">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="py-2 text-[var(--muted)] hover:text-[var(--foreground)] transition"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="/menu"
                                onClick={() => setOpen(false)}
                                className="mt-3 inline-flex items-center justify-center rounded-full border px-6 py-3 text-lg font-bold uppercase tracking-wide w-full"
                            >
                                Order Now
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            {/* Cart Drawer */}
            <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </>
    );
}
