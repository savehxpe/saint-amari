import type { Metadata } from "next";
import { BookingForm } from "@/components/forms/BookingForm";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Booking | SAINT AMARI", path: "/booking", description: "Book SAINT AMARI for intimate shows, brand moments, private events, and luxury music experiences." });

export default function BookingPage() {
  return (
    <main className="container-luxe grid min-h-screen gap-12 pt-32 pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-champagne/65">Booking</p>
        <h1 className="mt-4 font-serif text-6xl leading-none text-cream md:text-8xl">Bring the room closer.</h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-cream/62">
          For private performances, listening experiences, luxury brand moments, and curated live sets.
        </p>
      </div>
      <BookingForm />
    </main>
  );
}
