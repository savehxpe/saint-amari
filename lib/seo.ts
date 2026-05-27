import type { Metadata } from "next";
import type { JournalPost, TourDate } from "@/lib/types";
import { absoluteUrl } from "@/lib/utils";

export const siteConfig = {
  name: "SAINT AMARI",
  title: "SAINT AMARI | Official Website",
  description:
    "Official website of SAINT AMARI, a luxury R&B and soul artist creating cinematic songs for the ones who still feel everything.",
  keywords: [
    "SAINT AMARI",
    "R&B artist",
    "soul singer",
    "new R&B music",
    "official artist website",
    "R&B booking",
    "listening room"
  ]
};

export function createMetadata({
  title = siteConfig.title,
  description = siteConfig.description,
  path = "/",
  image = "/og.jpg"
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
} = {}): Metadata {
  const url = absoluteUrl(path);

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title,
    description,
    keywords: siteConfig.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

export const musicGroupJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "SAINT AMARI",
  genre: ["R&B", "Soul", "Alternative R&B"],
  url: absoluteUrl(),
  description: siteConfig.description
};

export function blogPostingJsonLd(post: JournalPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.cover_url,
    datePublished: post.created_at,
    dateModified: post.created_at,
    author: { "@type": "Person", name: "SAINT AMARI" },
    publisher: { "@type": "Organization", name: "SAINT AMARI" },
    mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`)
  };
}

export function eventJsonLd(event: TourDate) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `SAINT AMARI live in ${event.city}`,
    startDate: event.event_date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.venue,
      address: event.city
    },
    performer: { "@type": "MusicGroup", name: "SAINT AMARI" },
    offers: event.ticket_url
      ? {
          "@type": "Offer",
          url: event.ticket_url,
          availability: "https://schema.org/InStock"
        }
      : undefined
  };
}
