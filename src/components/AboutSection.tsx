"use client";

import Image from "next/image";
import { ABOUT } from "@/lib/about";

export default function AboutSection() {
    return (
        <section
            id="about"
            className="relative overflow-hidden py-12 sm:py-16"
        >

            <div className="relative mx-auto max-w-6xl px-4">
                <div className="grid gap-8 md:grid-cols-2 md:items-center">
                    {/* Left: family photo + badge */}
                    <div className="relative">
                        <div className="relative w-full max-w-[520px]">
                            <Image
                                src="/images/family-photo.jpeg"
                                alt="Rob and Maxie at Rob's Pizza"
                                width={1177}
                                height={1600}
                                className="w-full h-auto rounded-2xl border border-[var(--border)] object-contain"
                                priority
                            />
                        </div>

                        {/* Badge */}
                        <div className="absolute -bottom-4 -left-4 rounded-full bg-[var(--orange)] px-4 py-3 text-[var(--background)] shadow-lg border border-black/10">
                            <div className="text-xs font-extrabold uppercase tracking-widest">
                                {ABOUT.badgeText}
                            </div>
                        </div>
                    </div>

                    {/* Right: text */}
                    <div className="space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)]">
                            {ABOUT.heading}
                        </h2>

                        <div className="space-y-3 text-[var(--foreground)]/90">
                            {ABOUT.body.map((p) => (
                                <p key={p} className="leading-relaxed">
                                    {p}
                                </p>
                            ))}
                        </div>

                        <div className="pt-2">
              <span className="inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-wide">
                Family owned • Fresh daily • Community loved
              </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
