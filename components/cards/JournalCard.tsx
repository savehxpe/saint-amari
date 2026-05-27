import Image from "next/image";
import Link from "next/link";
import type { JournalPost } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function JournalCard({ post }: { post: JournalPost }) {
  return (
    <Link href={`/journal/${post.slug}`} className="group grid gap-5 rounded-[1.75rem] border border-champagne/12 bg-cream/[0.035] p-4 transition hover:-translate-y-1 hover:border-champagne/35 hover:bg-cream/[0.055] md:grid-cols-[0.78fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
        <Image
          src={post.cover_url || "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop"}
          alt={post.title}
          fill
          sizes="(min-width: 768px) 30vw, 100vw"
          className="object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
        />
      </div>
      <div className="flex flex-col justify-center p-2">
        <p className="text-xs uppercase tracking-[0.35em] text-rose/80">{formatDate(post.created_at)}</p>
        <h2 className="mt-3 font-serif text-3xl text-cream md:text-4xl">{post.title}</h2>
        <p className="mt-4 text-sm leading-7 text-cream/58">{post.excerpt}</p>
      </div>
    </Link>
  );
}
