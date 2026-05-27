import Link from "next/link";

const navItems = [
  ["Music", "/music"],
  ["Listening Room", "/listening-room"],
  ["Journal", "/journal"],
  ["Tour", "/tour"],
  ["Store", "/store"],
  ["Booking", "/booking"]
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-champagne/10 bg-midnight/55 backdrop-blur-xl">
      <nav className="container-luxe flex h-20 items-center justify-between gap-6">
        <Link href="/" className="font-serif text-2xl tracking-[0.2em] text-cream">
          SAINT AMARI
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className="text-xs uppercase tracking-[0.22em] text-cream/62 transition hover:text-champagne">
              {label}
            </Link>
          ))}
        </div>
        <Link href="/admin/login" className="rounded-full border border-champagne/25 px-4 py-2 text-xs uppercase tracking-[0.22em] text-champagne transition hover:bg-champagne hover:text-midnight">
          Admin
        </Link>
      </nav>
    </header>
  );
}
