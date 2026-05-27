"use client";

import { useState, useTransition } from "react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { isValidEmail } from "@/lib/utils";

const initialState = {
  name: "",
  email: "",
  company: "",
  event_type: "",
  budget: "",
  message: ""
};

export function BookingForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState("");
  const [isPending, startTransition] = useTransition();

  function update(field: keyof typeof initialState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit() {
    setStatus("");
    if (!form.name.trim() || !isValidEmail(form.email) || !form.message.trim()) {
      setStatus("Name, valid email, and message are required.");
      return;
    }

    startTransition(async () => {
      const supabase = getBrowserSupabase();
      if (!supabase) {
        setStatus("Demo mode: connect Supabase to save booking requests.");
        setForm(initialState);
        return;
      }

      const { error } = await supabase.from("booking_requests").insert(form);
      if (error) {
        setStatus(error.message);
        return;
      }

      setStatus("Request received. The team will respond soon.");
      setForm(initialState);
    });
  }

  return (
    <div className="glass-panel rounded-[2.5rem] p-6 md:p-10">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" value={form.name} onChange={(value) => update("name", value)} />
        <Field label="Email" value={form.email} onChange={(value) => update("email", value)} type="email" />
        <Field label="Company" value={form.company} onChange={(value) => update("company", value)} />
        <Field label="Event type" value={form.event_type} onChange={(value) => update("event_type", value)} />
        <Field label="Budget" value={form.budget} onChange={(value) => update("budget", value)} />
        <label className="grid gap-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.28em] text-champagne/70">Message</span>
          <textarea value={form.message} onChange={(event) => update("message", event.target.value)} rows={6} className="rounded-[1.5rem] border border-champagne/16 bg-midnight/70 px-5 py-4 text-cream placeholder:text-cream/35" />
        </label>
      </div>
      <button onClick={submit} disabled={isPending} className="magnetic-button mt-7 rounded-full bg-champagne px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-midnight disabled:opacity-55">
        {isPending ? "Sending" : "Send booking request"}
      </button>
      {status ? <p className="mt-4 text-sm text-rose">{status}</p> : null}
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs uppercase tracking-[0.28em] text-champagne/70">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} type={type} className="min-h-14 rounded-full border border-champagne/16 bg-midnight/70 px-5 text-cream placeholder:text-cream/35" />
    </label>
  );
}
