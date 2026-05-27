import Link from "next/link";
import { StoreCard } from "@/components/cards/StoreCard";
import type { StoreItem } from "@/lib/types";

export function StorePreview({ items }: { items: StoreItem[] }) {
  return (
    <section className="container-luxe py-24">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">Store preview</p>
          <h2 className="mt-4 font-serif text-5xl text-cream md:text-7xl">Objects for the feeling.</h2>
        </div>
        <Link href="/store" className="hidden text-xs uppercase tracking-[0.28em] text-champagne hover:text-cream md:block">View store</Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => <StoreCard key={item.id} item={item} />)}
      </div>
    </section>
  );
}
