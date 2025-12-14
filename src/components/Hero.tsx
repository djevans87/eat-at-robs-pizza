"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const HERO_IMAGES = [
    {
        src: "/images/store-front.png",
        alt: "Rob's Pizza store front",
    },
    {
        src: "/images/hero-pizza-1.jpg",
        alt: "Fresh baked pepperoni pizza",
    },
    {
        src: "/images/hero-pizza-2.jpg",
        alt: "Hot pizza slice being served",
    },
];

const AUTOPLAY_INTERVAL = 5000; // 5 seconds

export default function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, AUTOPLAY_INTERVAL);

        return () => clearInterval(id);
    }, []);

    return (
        <section className="w-full">
            <Link href="/#menu-grid" className="block">
                <div className="relative h-[260px] sm:h-[320px] md:h-[420px] lg:h-[520px] w-full overflow-hidden cursor-pointer">
                    {/* Slides */}
                    {HERO_IMAGES.map((image, i) => (
                        <div
                            key={image.src}
                            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                                i === index ? "opacity-100" : "opacity-0"
                            }`}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                priority={i === 0}
                                className="object-cover"
                                sizes="100vw"
                            />
                        </div>
                    ))}

                    {/* Dark gradient overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Content overlay (still clickable because inside Link) */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-6 sm:px-6 sm:pb-8">
                        <div className="mx-auto flex max-w-6xl flex-col gap-3">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
                               Hand-tossed Pies
                            </h1>
                            <p className="max-w-xl text-sm sm:text-base text-gray-200 drop-shadow">
                                Tap to view the full menu &amp; order Rob&apos;s Pizza favorites.
                            </p>

                            {/* Faux button – just a styled span, whole hero is the link */}
                            <span className="inline-flex items-center justify-center rounded-full bg-[var(--orange)] px-5 py-2 text-sm sm:text-base font-semibold text-[var(--background)] shadow-lg group-hover:bg-[var(--orange-hover)] transition-colors w-fit">
                VIEW MENU
              </span>
                        </div>
                    </div>

                    {/* Dots / indicators */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-2">
                        {HERO_IMAGES.map((_, i) => (
                            <span
                                key={i}
                                className={`h-1.5 w-4 rounded-full transition-colors ${
                                    i === index
                                        ? "bg-[var(--orange)]"
                                        : "bg-white/40"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </Link>
        </section>
    );
}
