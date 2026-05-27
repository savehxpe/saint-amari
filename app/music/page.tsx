import type { Metadata } from "next";
import { ReleaseCard } from "@/components/cards/ReleaseCard";
import { getReleases } from "@/lib/supabase/server";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Music | SAINT AMARI", path: "/music", description: "Releases and stories from SAINT AMARI." });

export default async function MusicPage() {
  const releases = await getReleases();

  return (
    <main className="container-luxe pt-32 pb-24">
      <p className="text-xs uppercase tracking-[0.5em] text-champagne/65">Music</p>
      <h1 className="mt-4 max-w-4xl font-serif text-6xl leading-none text-cream md:text-8xl">A catalog built like a luxury magazine.</h1>
      <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {releases.map((release) => <ReleaseCard key={release.id} release={release} />)}
      </div>
    </main>
  );
}
