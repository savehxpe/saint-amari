import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPostingJsonLd, createMetadata } from "@/lib/seo";
import { getJournalPost, getJournalPosts } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getJournalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post) return createMetadata({ title: "Journal | SAINT AMARI", path: "/journal" });
  return createMetadata({ title: `${post.title} | SAINT AMARI`, description: post.excerpt || undefined, path: `/journal/${post.slug}`, image: post.cover_url || "/og.jpg" });
}

export default async function JournalDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post) notFound();

  return (
    <main className="container-luxe pt-32 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd(post)) }} />
      <p className="text-xs uppercase tracking-[0.45em] text-champagne/65">{formatDate(post.created_at)}</p>
      <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-none text-cream md:text-8xl">{post.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/62">{post.excerpt}</p>
      <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-[2.5rem] border border-champagne/12">
        <Image src={post.cover_url || "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop"} alt={post.title} fill priority sizes="100vw" className="object-cover opacity-82" />
      </div>
      <article className="prose prose-invert prose-lg mt-12 max-w-3xl prose-p:leading-9 prose-p:text-cream/70 prose-headings:font-serif prose-headings:text-cream">
        {(post.content || "").split("\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </article>
    </main>
  );
}
