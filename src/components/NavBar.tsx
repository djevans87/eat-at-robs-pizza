"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const { lines } = useCart(); // cart item count

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/#menu-grid", label: "Menu" },
        { href: "/location", label: "Location" },
    ];

    return (
        <>
            {/* ==== The Navbar itself ==== */}
            <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur overflow-visible">
                {/* === Big Logo (absolute left) === */}
                <Link
                    href="/"
                    className="absolute left-0 top-[50%] -translate-y-1 sm:left-4 z-50"
                >
                    <div className="relative h-[200px] w-[200px] sm:h-[160px] sm:w-[160px] lg:h-[200px] lg:w-[200px]">
                        <Image
                            src="/images/Robs-Pizza-Logo-2025.png"
                            alt="Rob's Pizza logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </Link>

                {/* === Main Nav Row === */}
                <nav className="flex w-full items-center justify-between px-6 py-3">
                    {/* Spacer to push center content */}
                    <div className="w-[180px] sm:w-[200px] lg:w-[220px]" />

                    {/* === Centered Title + Phone === */}
                    <div className="flex flex-col items-center leading-tight">
            <span className="text-lg font-bold text-[var(--foreground)]">
              Rob&apos;s Pizza
            </span>
                        <Link
                            href="/order"
                            className="text-[var(--orange)] text-sm font-semibold"
                        >
                            (517) 851-8402
                        </Link>
                    </div>

                    {/* === Right Side: Desktop Links + Cart + Mobile Hamburger === */}
                    <div className="flex items-center gap-4">
                        {/* Desktop nav links */}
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
                                href="/order"
                                className="inline-block rounded-lg border px-5 py-3 font-semibold"
                            >
                                Order Now
                            </Link>
                        </div>

                        {/* === Cart Button (Desktop + Mobile) === */}
                        <button
                            onClick={() => setDrawerOpen(true)}
                            className="relative rounded-full border px-3 py-2 text-sm font-semibold hover:bg-[var(--surface-hover)] transition"
                        >
                            Cart
                            {lines.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--orange)] text-xs font-bold text-white">
                  {lines.length}
                </span>
                            )}
                        </button>

                        {/* === Mobile Hamburger === */}
                        <button
                            onClick={() => setOpen(!open)}
                            className={`md:hidden p-3 rounded-full bg-[var(--orange)] text-[var(--background)] hover:bg-[var(--orange-hover)] transition-colors transition-transform ${
                                open ? "rotate-90" : ""
                            }`}
                            aria-label={open ? "Close menu" : "Open menu"}
                        >
                            {open ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </nav>

                {/* === Mobile dropdown === */}
                {open && (
                    <div className="border-t border-[var(--border)] bg-[var(--surface)] md:hidden">
                        <div className="flex flex-col gap-2 px-6 py-3 text-sm font-medium">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="py-1 text-[var(--muted)] hover:text-[var(--foreground)] transition"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="/order"
                                onClick={() => setOpen(false)}
                                className="mt-3 inline-flex items-center justify-center rounded-full border px-6 py-3 text-lg font-bold uppercase tracking-wide w-full text-center"
                            >
                                Order Now
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            {/* ==== Cart Drawer (appears over everything) ==== */}
            <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </>
    );
}
