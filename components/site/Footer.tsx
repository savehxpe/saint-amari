import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-champagne/10 py-12">
      <div className="container-luxe grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-3xl tracking-[0.18em] text-cream">SAINT AMARI</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-cream/55">
            Luxury R&B and soul for late-night devotion, private feelings, and cinematic connection.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-cream/62">
          <Link href="/music" className="hover:text-champagne">Music</Link>
          <Link href="/listening-room" className="hover:text-champagne">Listening Room</Link>
          <Link href="/journal" className="hover:text-champagne">Journal</Link>
          <Link href="/booking" className="hover:text-champagne">Booking</Link>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-champagne/75">For the ones</p>
          <p className="lyric-italic mt-4 text-2xl text-cream/78">who still feel everything.</p>
        </div>
      </div>
    </footer>
  );
}
