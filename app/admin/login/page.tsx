"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function login() {
    setMessage("");
    startTransition(async () => {
      const supabase = getBrowserSupabase();
      if (!supabase) {
        setMessage("Add Supabase env vars before using admin auth.");
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage(error.message);
        return;
      }
      router.push("/admin");
    });
  }

  return (
    <main className="container-luxe flex min-h-screen items-center justify-center pt-28 pb-20">
      <div className="glass-panel w-full max-w-lg rounded-[2.5rem] p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">Admin login</p>
        <h1 className="mt-4 font-serif text-6xl text-cream">Backstage.</h1>
        <div className="mt-8 grid gap-4">
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="admin@example.com" className="min-h-14 rounded-full border border-champagne/16 bg-midnight/70 px-5 text-cream" />
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" className="min-h-14 rounded-full border border-champagne/16 bg-midnight/70 px-5 text-cream" />
          <button onClick={login} disabled={isPending} className="rounded-full bg-champagne px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-midnight disabled:opacity-55">
            {isPending ? "Signing in" : "Sign in"}
          </button>
        </div>
        {message ? <p className="mt-4 text-sm text-rose">{message}</p> : null}
      </div>
    </main>
  );
}
