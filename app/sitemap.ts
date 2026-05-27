import type { MetadataRoute } from "next";
import { getJournalPosts } from "@/lib/supabase/server";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getJournalPosts();
  const staticRoutes = ["", "/music", "/listening-room", "/journal", "/tour", "/store", "/booking"];

  return [
    ...staticRoutes.map((route) => ({ url: absoluteUrl(route), lastModified: new Date() })),
    ...posts.map((post) => ({ url: absoluteUrl(`/journal/${post.slug}`), lastModified: new Date(post.created_at) }))
  ];
}
