import Link from "next/link";
import { JournalCard } from "@/components/cards/JournalCard";
import type { JournalPost } from "@/lib/types";

export function JournalPreview({ posts }: { posts: JournalPost[] }) {
  return (
    <section className="container-luxe py-24">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">Journal</p>
          <h2 className="mt-4 font-serif text-5xl text-cream md:text-7xl">Letters from after dark.</h2>
        </div>
        <Link href="/journal" className="hidden text-xs uppercase tracking-[0.28em] text-champagne hover:text-cream md:block">Read journal</Link>
      </div>
      <div className="grid gap-5">
        {posts.map((post) => <JournalCard key={post.id} post={post} />)}
      </div>
    </section>
  );
}
