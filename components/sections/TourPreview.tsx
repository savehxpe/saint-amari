import Link from "next/link";
import { TourCard } from "@/components/cards/TourCard";
import type { TourDate } from "@/lib/types";

export function TourPreview({ dates }: { dates: TourDate[] }) {
  return (
    <section className="container-luxe py-24">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">Tour dates</p>
          <h2 className="mt-4 font-serif text-5xl text-cream md:text-7xl">Intimate rooms. Real voices.</h2>
        </div>
        <Link href="/tour" className="hidden text-xs uppercase tracking-[0.28em] text-champagne hover:text-cream md:block">All shows</Link>
      </div>
      <div className="glass-panel rounded-[2rem] px-6 md:px-10">
        {dates.map((date) => <TourCard key={date.id} date={date} />)}
      </div>
    </section>
  );
}
