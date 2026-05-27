"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import type { SiteTable } from "@/lib/types";

export type FieldConfig = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "date" | "datetime-local" | "number" | "boolean";
  required?: boolean;
};

type Row = Record<string, string | number | boolean | null> & { id: string };

export function CrudTable({ table, title, fields, readOnly = false }: { table: SiteTable; title: string; fields: FieldConfig[]; readOnly?: boolean }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [form, setForm] = useState<Record<string, string | boolean>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  const [isPending, startTransition] = useTransition();

  const load = useCallback(async () => {
    setLoading(true);
    const supabase = getBrowserSupabase();
    if (!supabase) {
      setToast("Connect Supabase env vars to manage live content.");
      setLoading(false);
      return;
    }
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    if (error) setToast(error.message);
    setRows((data || []) as Row[]);
    setLoading(false);
  }, [table]);

  useEffect(() => {
    void load();
  }, [load]);

  function startEdit(row: Row) {
    setEditingId(row.id);
    const next: Record<string, string | boolean> = {};
    fields.forEach((field) => {
      const value = row[field.key];
      if (field.type === "boolean") next[field.key] = Boolean(value);
      else next[field.key] = value === null || value === undefined ? "" : String(value).slice(0, field.type === "datetime-local" ? 16 : undefined);
    });
    setForm(next);
  }

  function reset() {
    setEditingId(null);
    setForm({});
  }

  function validate() {
    const missing = fields.find((field) => field.required && !String(form[field.key] || "").trim());
    if (missing) {
      setToast(`${missing.label} is required.`);
      return false;
    }
    return true;
  }

  function save() {
    setToast("");
    if (!validate()) return;
    startTransition(async () => {
      const supabase = getBrowserSupabase();
      if (!supabase) return;
      const payload = fields.reduce<Record<string, string | number | boolean | null>>((acc, field) => {
        const value = form[field.key];
        if (field.type === "number") acc[field.key] = value === "" || value === undefined ? null : Number(value);
        else acc[field.key] = value === "" || value === undefined ? null : value;
        return acc;
      }, {});

      const result = editingId
        ? await supabase.from(table).update(payload).eq("id", editingId)
        : await supabase.from(table).insert(payload);

      if (result.error) {
        setToast(result.error.message);
        return;
      }
      setToast(editingId ? "Updated." : "Created.");
      reset();
      await load();
    });
  }

  function remove(id: string) {
    if (!window.confirm("Delete this item? This cannot be undone.")) return;
    startTransition(async () => {
      const supabase = getBrowserSupabase();
      if (!supabase) return;
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) {
        setToast(error.message);
        return;
      }
      setToast("Deleted.");
      await load();
    });
  }

  return (
    <section className="rounded-[2rem] border border-champagne/12 bg-midnight/55 p-5 md:p-7">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="font-serif text-4xl text-cream">{title}</h2>
          <p className="mt-1 text-sm text-cream/45">{rows.length} records</p>
        </div>
        {toast ? <p className="rounded-full border border-rose/25 px-4 py-2 text-sm text-rose">{toast}</p> : null}
      </div>

      {!readOnly ? (
        <div className="mt-7 grid gap-4 rounded-[1.5rem] border border-champagne/10 bg-cream/[0.035] p-4 md:grid-cols-2">
          {fields.map((field) => (
            <label key={field.key} className={field.type === "textarea" ? "grid gap-2 md:col-span-2" : "grid gap-2"}>
              <span className="text-xs uppercase tracking-[0.22em] text-champagne/65">{field.label}</span>
              {field.type === "textarea" ? (
                <textarea rows={4} value={String(form[field.key] || "")} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className="rounded-[1rem] border border-champagne/12 bg-midnight/80 px-4 py-3 text-sm text-cream" />
              ) : field.type === "boolean" ? (
                <select value={String(Boolean(form[field.key]))} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value === "true" }))} className="min-h-12 rounded-full border border-champagne/12 bg-midnight/80 px-4 text-sm text-cream">
                  <option value="true">True</option>
                  <option value="false">False</option>
                </select>
              ) : (
                <input type={field.type || "text"} value={String(form[field.key] || "")} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className="min-h-12 rounded-full border border-champagne/12 bg-midnight/80 px-4 text-sm text-cream" />
              )}
            </label>
          ))}
          <div className="flex gap-3 md:col-span-2">
            <button onClick={save} disabled={isPending} className="rounded-full bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-midnight disabled:opacity-50">
              {editingId ? "Update" : "Create"}
            </button>
            {editingId ? <button onClick={reset} className="rounded-full border border-champagne/20 px-5 py-3 text-xs uppercase tracking-[0.22em] text-champagne">Cancel</button> : null}
          </div>
        </div>
      ) : null}

      <div className="mt-7 overflow-x-auto">
        {loading ? <p className="py-10 text-center text-sm text-cream/45">Loading {title.toLowerCase()}...</p> : null}
        {!loading && rows.length === 0 ? <p className="rounded-[1.5rem] border border-champagne/10 py-10 text-center text-sm text-cream/45">No records yet.</p> : null}
        {!loading && rows.length > 0 ? (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.22em] text-champagne/65">
              <tr>
                {fields.slice(0, 5).map((field) => <th key={field.key} className="border-b border-champagne/10 px-3 py-3">{field.label}</th>)}
                <th className="border-b border-champagne/10 px-3 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-champagne/8 text-cream/65">
                  {fields.slice(0, 5).map((field) => <td key={field.key} className="max-w-[240px] truncate px-3 py-4">{String(row[field.key] ?? "")}</td>)}
                  <td className="px-3 py-4">
                    <div className="flex gap-2">
                      {!readOnly ? <button onClick={() => startEdit(row)} className="rounded-full border border-champagne/20 px-3 py-2 text-xs text-champagne">Edit</button> : null}
                      <button onClick={() => remove(row.id)} className="rounded-full border border-rose/25 px-3 py-2 text-xs text-rose" aria-label="Delete row"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </div>
    </section>
  );
}
