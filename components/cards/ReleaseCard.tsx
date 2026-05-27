import Image from "next/image";
import Link from "next/link";
import type { Release } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function ReleaseCard({ release }: { release: Release }) {
  return (
    <article className="group glass-panel overflow-hidden rounded-[2rem]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={release.cover_url || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop"}
          alt={`${release.title} cover`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-transparent" />
      </div>
      <div className="p-7">
        <p className="text-xs uppercase tracking-[0.35em] text-champagne/65">{formatDate(release.release_date)}</p>
        <h2 className="mt-3 font-serif text-4xl text-cream">{release.title}</h2>
        <p className="mt-4 min-h-20 text-sm leading-7 text-cream/62">{release.story}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {release.spotify_url ? <Link className="rounded-full border border-champagne/25 px-4 py-2 text-xs uppercase tracking-[0.2em] text-champagne" href={release.spotify_url}>Spotify</Link> : null}
          {release.apple_url ? <Link className="rounded-full border border-champagne/25 px-4 py-2 text-xs uppercase tracking-[0.2em] text-champagne" href={release.apple_url}>Apple</Link> : null}
          {release.youtube_url ? <Link className="rounded-full border border-champagne/25 px-4 py-2 text-xs uppercase tracking-[0.2em] text-champagne" href={release.youtube_url}>YouTube</Link> : null}
        </div>
      </div>
    </article>
  );
}
