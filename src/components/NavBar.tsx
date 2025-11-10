"use client";
import Link from "next/link";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
            <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-6">
                <Link href="/" className="font-bold text-xl">Rob&apos;s Pizza</Link>
                <div className="ml-auto flex gap-4">
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/menu">Menu</Link>
                    <Link href="/order" className="font-semibold">Order</Link>
                    <Link href="/contact">Contact</Link>
                </div>
            </nav>
        </header>
    );
}
