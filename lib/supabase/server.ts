import { createClient } from "@supabase/supabase-js";
import {
  demoListeningItems,
  demoJournalPosts,
  demoReleases,
  demoStoreItems,
  demoTourDates
} from "@/lib/demo-data";
import type { JournalPost, ListeningRoomItem, Release, StoreItem, TourDate } from "@/lib/types";

function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false }
  });
}

async function safeQuery<T>(query: PromiseLike<{ data: T[] | null; error: unknown }>, fallback: T[]) {
  try {
    const { data, error } = await query;
    if (error || !data) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export async function getReleases(limit?: number): Promise<Release[]> {
  const supabase = getServerSupabase();
  if (!supabase) return demoReleases.slice(0, limit);

  let query = supabase.from("releases").select("*").order("release_date", { ascending: false });
  if (limit) query = query.limit(limit);

  return safeQuery<Release>(query, demoReleases.slice(0, limit));
}

export async function getListeningRoomItems(): Promise<ListeningRoomItem[]> {
  const supabase = getServerSupabase();
  if (!supabase) return demoListeningItems;

  return safeQuery<ListeningRoomItem>(
    supabase.from("listening_room_items").select("*").eq("active", true).order("created_at", { ascending: false }),
    demoListeningItems
  );
}

export async function getJournalPosts(limit?: number): Promise<JournalPost[]> {
  const supabase = getServerSupabase();
  if (!supabase) return demoJournalPosts.slice(0, limit);

  let query = supabase
    .from("journal_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (limit) query = query.limit(limit);

  return safeQuery<JournalPost>(query, demoJournalPosts.slice(0, limit));
}

export async function getJournalPost(slug: string): Promise<JournalPost | null> {
  const fallback = demoJournalPosts.find((post) => post.slug === slug) ?? null;
  const supabase = getServerSupabase();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("journal_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .single();
    if (error || !data) return fallback;
    return data as JournalPost;
  } catch {
    return fallback;
  }
}

export async function getTourDates(limit?: number): Promise<TourDate[]> {
  const supabase = getServerSupabase();
  if (!supabase) return demoTourDates.slice(0, limit);

  let query = supabase.from("tour_dates").select("*").order("event_date", { ascending: true });
  if (limit) query = query.limit(limit);

  return safeQuery<TourDate>(query, demoTourDates.slice(0, limit));
}

export async function getStoreItems(limit?: number): Promise<StoreItem[]> {
  const supabase = getServerSupabase();
  if (!supabase) return demoStoreItems.slice(0, limit);

  let query = supabase.from("store_items").select("*").order("created_at", { ascending: false });
  if (limit) query = query.limit(limit);

  return safeQuery<StoreItem>(query, demoStoreItems.slice(0, limit));
}
