"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { AdminStats } from "@/components/admin/AdminStats";
import { CrudTable, type FieldConfig } from "@/components/admin/CrudTable";

const managers: { key: string; table: Parameters<typeof CrudTable>[0]["table"]; title: string; readOnly?: boolean; fields: FieldConfig[] }[] = [
  {
    key: "releases",
    table: "releases",
    title: "Releases",
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "cover_url", label: "Cover URL" },
      { key: "release_date", label: "Release date", type: "date" },
      { key: "story", label: "Story", type: "textarea" },
      { key: "spotify_url", label: "Spotify URL" },
      { key: "apple_url", label: "Apple URL" },
      { key: "youtube_url", label: "YouTube URL" }
    ]
  },
  {
    key: "listening",
    table: "listening_room_items",
    title: "Listening Room",
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "audio_preview_url", label: "Audio preview URL" },
      { key: "image_url", label: "Image URL" },
      { key: "active", label: "Active", type: "boolean" }
    ]
  },
  {
    key: "journal",
    table: "journal_posts",
    title: "Journal",
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "slug", label: "Slug", required: true },
      { key: "excerpt", label: "Excerpt", type: "textarea" },
      { key: "content", label: "Content", type: "textarea" },
      { key: "cover_url", label: "Cover URL" },
      { key: "published", label: "Published", type: "boolean" }
    ]
  },
  {
    key: "tour",
    table: "tour_dates",
    title: "Tour Dates",
    fields: [
      { key: "city", label: "City" },
      { key: "venue", label: "Venue" },
      { key: "event_date", label: "Event date", type: "datetime-local" },
      { key: "ticket_url", label: "Ticket URL" }
    ]
  },
  {
    key: "store",
    table: "store_items",
    title: "Store Items",
    fields: [
      { key: "name", label: "Name", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "image_url", label: "Image URL" },
      { key: "price", label: "Price", type: "number" },
      { key: "external_url", label: "External URL" },
      { key: "status", label: "Status" }
    ]
  },
  {
    key: "bookings",
    table: "booking_requests",
    title: "Booking Requests",
    readOnly: true,
    fields: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "company", label: "Company" },
      { key: "event_type", label: "Event Type" },
      { key: "budget", label: "Budget" },
      { key: "message", label: "Message" }
    ]
  },
  {
    key: "fans",
    table: "fan_emails",
    title: "Fan Emails",
    readOnly: true,
    fields: [
      { key: "email", label: "Email" },
      { key: "source", label: "Source" },
      { key: "created_at", label: "Created" }
    ]
  }
];

export function AdminShell() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [active, setActive] = useState(managers[0].key);
  const [stats, setStats] = useState({ fans: 0, upcomingShows: 0, publishedPosts: 0, activeListeningItems: 0 });

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push("/admin/login");
      setUser(data.user);
    });

    Promise.all([
      supabase.from("fan_emails").select("id", { count: "exact", head: true }),
      supabase.from("tour_dates").select("id", { count: "exact", head: true }).gte("event_date", new Date().toISOString()),
      supabase.from("journal_posts").select("id", { count: "exact", head: true }).eq("published", true),
      supabase.from("listening_room_items").select("id", { count: "exact", head: true }).eq("active", true)
    ]).then(([fans, shows, posts, listening]) => {
      setStats({
        fans: fans.count || 0,
        upcomingShows: shows.count || 0,
        publishedPosts: posts.count || 0,
        activeListeningItems: listening.count || 0
      });
    });
  }, [router]);

  async function signOut() {
    const supabase = getBrowserSupabase();
    await supabase?.auth.signOut();
    router.push("/admin/login");
  }

  const manager = managers.find((item) => item.key === active) || managers[0];

  return (
    <main className="container-luxe min-h-screen pt-32 pb-20">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">Admin dashboard</p>
          <h1 className="mt-3 font-serif text-6xl text-cream">Content house.</h1>
          <p className="mt-3 text-sm text-cream/50">{user?.email || "Supabase admin session required."}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/" className="rounded-full border border-champagne/20 px-5 py-3 text-xs uppercase tracking-[0.22em] text-champagne">Site</Link>
          <button onClick={signOut} className="rounded-full bg-cream px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-midnight">Sign out</button>
        </div>
      </div>
      <AdminStats stats={stats} />
      <div className="my-8 flex gap-2 overflow-x-auto pb-2">
        {managers.map((item) => (
          <button key={item.key} onClick={() => setActive(item.key)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] ${active === item.key ? "bg-champagne text-midnight" : "border border-champagne/14 text-champagne"}`}>
            {item.title}
          </button>
        ))}
      </div>
      <CrudTable table={manager.table} title={manager.title} fields={manager.fields} readOnly={manager.readOnly} />
    </main>
  );
}
