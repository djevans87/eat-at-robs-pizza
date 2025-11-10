import Image from "next/image";

export default function HomePage() {
  return (
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-extrabold mb-4">Stockbridge’s favorite hand-tossed pies</h1>
          <p className="text-lg mb-6">Fresh dough daily. Premium toppings. Pickup & delivery.</p>
          <a href="/order" className="inline-block rounded-lg border px-5 py-3 font-semibold">Order Now</a>
        </div>
        <div className="aspect-[4/3] rounded-xl bg-gray-100">
            <Image src="/images/store-front.png"
                   alt="store front"
                   width={1200}
                   height={1200}
            />
        </div>
      </section>
  );
}
