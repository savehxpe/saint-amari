import Link from "next/link";
import type { Release } from "@/lib/types";
import { ReleaseCard } from "@/components/cards/ReleaseCard";

export function LatestRelease({ releases }: { releases: Release[] }) {
  return (
    <section className="container-luxe py-24">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">Latest release</p>
          <h2 className="mt-4 font-serif text-5xl text-cream md:text-7xl">Velvet on vinyl.</h2>
        </div>
        <Link href="/music" className="hidden text-xs uppercase tracking-[0.28em] text-champagne hover:text-cream md:block">All music</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {releases.map((release) => <ReleaseCard key={release.id} release={release} />)}
      </div>
    </section>
  );
}
