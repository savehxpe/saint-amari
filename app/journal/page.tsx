import type { Metadata } from "next";
import { JournalCard } from "@/components/cards/JournalCard";
import { getJournalPosts } from "@/lib/supabase/server";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Journal | SAINT AMARI", path: "/journal", description: "Notes, stories, and private context from SAINT AMARI." });

export default async function JournalPage() {
  const posts = await getJournalPosts();

  return (
    <main className="container-luxe pt-32 pb-24">
      <p className="text-xs uppercase tracking-[0.5em] text-champagne/65">Journal</p>
      <h1 className="mt-4 max-w-4xl font-serif text-6xl leading-none text-cream md:text-8xl">The emotional architecture behind the songs.</h1>
      <div className="mt-14 grid gap-5">
        {posts.map((post) => <JournalCard key={post.id} post={post} />)}
      </div>
    </main>
  );
}
