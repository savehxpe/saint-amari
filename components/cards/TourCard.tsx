import Link from "next/link";
import type { TourDate } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function TourCard({ date }: { date: TourDate }) {
  return (
    <article className="grid items-center gap-5 border-b border-champagne/12 py-6 md:grid-cols-[0.8fr_1fr_auto]">
      <p className="font-serif text-3xl text-champagne">{formatDate(date.event_date)}</p>
      <div>
        <h2 className="text-xl text-cream">{date.city}</h2>
        <p className="mt-1 text-sm uppercase tracking-[0.22em] text-cream/45">{date.venue}</p>
      </div>
      {date.ticket_url ? (
        <Link href={date.ticket_url} className="magnetic-button rounded-full border border-champagne/28 px-5 py-3 text-xs uppercase tracking-[0.25em] text-champagne">
          Tickets
        </Link>
      ) : (
        <span className="text-xs uppercase tracking-[0.25em] text-cream/42">Soon</span>
      )}
    </article>
  );
}
