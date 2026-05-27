import Link from "next/link";

export function ListeningRoomPreview() {
  return (
    <section className="container-luxe py-20">
      <div className="glass-panel relative overflow-hidden rounded-[2.5rem] p-8 md:p-14">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-burgundy/50 blur-3xl" />
        <p className="text-xs uppercase tracking-[0.45em] text-rose">Private vault</p>
        <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-none text-cream md:text-8xl">Open the room before the world hears it.</h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-cream/62">
          Email-gated previews, lyric notes, voice memos, and behind-the-song cards built for an intimate fan relationship.
        </p>
        <Link href="/listening-room" className="magnetic-button mt-9 inline-flex rounded-full bg-cream px-7 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-midnight">
          Enter Listening Room
        </Link>
      </div>
    </section>
  );
}
