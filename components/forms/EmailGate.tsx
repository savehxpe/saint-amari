"use client";

import { useState, useTransition } from "react";
import { LockKeyhole } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import type { ListeningRoomItem } from "@/lib/types";
import { isValidEmail } from "@/lib/utils";

export function EmailGate({ items }: { items: ListeningRoomItem[] }) {
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function submit() {
    setMessage("");
    if (!isValidEmail(email)) {
      setMessage("Enter a valid email to unlock the room.");
      return;
    }

    startTransition(async () => {
      const supabase = getBrowserSupabase();
      if (supabase) {
        const { error } = await supabase.from("fan_emails").upsert({ email, source: "listening_room" }, { onConflict: "email" });
        if (error) {
          setMessage(error.message);
          return;
        }
      }
      setUnlocked(true);
      setMessage("The listening room is open.");
    });
  }

  if (!unlocked) {
    return (
      <div className="glass-panel mx-auto max-w-2xl rounded-[2.5rem] p-8 text-center md:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-champagne/25 bg-champagne/10 text-champagne">
          <LockKeyhole size={26} />
        </div>
        <p className="mt-7 text-xs uppercase tracking-[0.45em] text-rose">Private access</p>
        <h1 className="mt-4 font-serif text-5xl text-cream md:text-7xl">Enter the listening room.</h1>
        <p className="mt-5 text-sm leading-7 text-cream/62">Join the list to unlock unreleased previews, lyric notes, and private song context.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="you@example.com"
            className="min-h-14 flex-1 rounded-full border border-champagne/18 bg-midnight/70 px-5 text-cream placeholder:text-cream/35"
          />
          <button disabled={isPending} onClick={submit} className="magnetic-button rounded-full bg-champagne px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-midnight disabled:opacity-55">
            {isPending ? "Opening" : "Unlock"}
          </button>
        </div>
        {message ? <p className="mt-4 text-sm text-rose">{message}</p> : null}
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <article key={item.id} className="glass-panel rounded-[2rem] p-7">
          <p className="text-xs uppercase tracking-[0.35em] text-champagne/65">Unlocked</p>
          <h2 className="mt-3 font-serif text-4xl text-cream">{item.title}</h2>
          <p className="mt-4 text-sm leading-7 text-cream/62">{item.description}</p>
          <div className="mt-6 rounded-2xl border border-champagne/12 bg-midnight/60 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-rose">Private preview URL</p>
            <p className="mt-2 break-all text-sm text-cream/65">{item.audio_preview_url || "Preview coming soon"}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
