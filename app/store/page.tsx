import type { Metadata } from "next";
import { StoreCard } from "@/components/cards/StoreCard";
import { createMetadata } from "@/lib/seo";
import { getStoreItems } from "@/lib/supabase/server";

export const metadata: Metadata = createMetadata({ title: "Store | SAINT AMARI", path: "/store", description: "SAINT AMARI merch preview: vinyl, hoodie, candle, and poster." });

export default async function StorePage() {
  const items = await getStoreItems();

  return (
    <main className="container-luxe pt-32 pb-24">
      <p className="text-xs uppercase tracking-[0.5em] text-champagne/65">Store preview</p>
      <h1 className="mt-4 max-w-4xl font-serif text-6xl leading-none text-cream md:text-8xl">Merchandise with restraint.</h1>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => <StoreCard key={item.id} item={item} />)}
      </div>
    </main>
  );
}
