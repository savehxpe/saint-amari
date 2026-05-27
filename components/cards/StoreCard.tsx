import Image from "next/image";
import Link from "next/link";
import type { StoreItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function StoreCard({ item }: { item: StoreItem }) {
  const content = (
    <article className="group overflow-hidden rounded-[2rem] border border-champagne/12 bg-cream/[0.035] transition hover:-translate-y-1 hover:border-champagne/34">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={item.image_url || "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=1200&auto=format&fit=crop"}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover opacity-76 transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-serif text-3xl text-cream">{item.name}</h2>
          <span className="text-sm text-champagne">{formatPrice(item.price)}</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-cream/55">{item.description}</p>
        <p className="mt-5 text-xs uppercase tracking-[0.3em] text-rose">{item.status?.replace("_", " ") || "coming soon"}</p>
      </div>
    </article>
  );

  return item.external_url ? <Link href={item.external_url}>{content}</Link> : content;
}
