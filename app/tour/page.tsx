import type { Metadata } from "next";
import { TourCard } from "@/components/cards/TourCard";
import { createMetadata, eventJsonLd } from "@/lib/seo";
import { getTourDates } from "@/lib/supabase/server";

export const metadata: Metadata = createMetadata({ title: "Tour | SAINT AMARI", path: "/tour", description: "Upcoming intimate SAINT AMARI shows and ticket links." });

export default async function TourPage() {
  const dates = await getTourDates();

  return (
    <main className="container-luxe pt-32 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dates.map(eventJsonLd)) }} />
      <p className="text-xs uppercase tracking-[0.5em] text-champagne/65">Tour</p>
      <h1 className="mt-4 max-w-4xl font-serif text-6xl leading-none text-cream md:text-8xl">Small rooms. Heavy feelings.</h1>
      <div className="glass-panel mt-14 rounded-[2rem] px-6 md:px-10">
        {dates.map((date) => <TourCard key={date.id} date={date} />)}
      </div>
    </main>
  );
}
