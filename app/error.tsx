"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="container-luxe flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="text-xs uppercase tracking-[0.45em] text-rose">Something faded out</p>
      <h1 className="mt-6 font-serif text-5xl text-cream">The room needs a reset.</h1>
      <button onClick={reset} className="magnetic-button mt-8 rounded-full bg-champagne px-6 py-3 text-sm uppercase tracking-[0.25em] text-midnight">
        Try again
      </button>
    </main>
  );
}
