import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-luxe flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="text-xs uppercase tracking-[0.45em] text-champagne/70">Lost in the afterglow</p>
      <h1 className="mt-6 font-serif text-5xl text-cream md:text-7xl">This room is closed.</h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-cream/62">
        The page you are looking for slipped out before sunrise. Return to the official house of SAINT AMARI.
      </p>
      <Link href="/" className="magnetic-button mt-8 rounded-full border border-champagne/35 px-6 py-3 text-sm uppercase tracking-[0.25em] text-champagne">
        Back home
      </Link>
    </main>
  );
}
