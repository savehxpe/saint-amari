import type {
  BookingRequest,
  FanEmail,
  JournalPost,
  ListeningRoomItem,
  Release,
  StoreItem,
  TourDate
} from "@/lib/types";

export const demoReleases: Release[] = [
  {
    id: "release-1",
    title: "Midnight Mercy",
    cover_url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop",
    release_date: "2026-02-14",
    story:
      "A late-night confession wrapped in brushed drums, candle smoke, and velvet harmonies.",
    spotify_url: "https://open.spotify.com/",
    apple_url: "https://music.apple.com/",
    youtube_url: "https://youtube.com/"
  },
  {
    id: "release-2",
    title: "Silk After Rain",
    cover_url: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    release_date: "2025-11-08",
    story: "An intimate soul record for the ride home after the text you should not have sent.",
    spotify_url: "https://open.spotify.com/",
    apple_url: "https://music.apple.com/",
    youtube_url: "https://youtube.com/"
  }
];

export const demoListeningItems: ListeningRoomItem[] = [
  {
    id: "vault-1",
    title: "Voice Memo 03: Burgundy Room",
    description: "Raw chorus sketch with a whispered bridge note from SAINT AMARI.",
    audio_preview_url: "https://example.com/private-preview-1.mp3",
    image_url: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
    active: true
  },
  {
    id: "vault-2",
    title: "Behind the Song: Midnight Mercy",
    description: "A private lyric card about wanting softness without surrendering your mystery.",
    audio_preview_url: "https://example.com/private-preview-2.mp3",
    image_url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    active: true
  }
];

export const demoJournalPosts: JournalPost[] = [
  {
    id: "post-1",
    title: "The Architecture of a Late-Night Song",
    slug: "architecture-of-a-late-night-song",
    excerpt: "How silence, restraint, and one honest line can hold an entire room.",
    content:
      "There is a point after midnight when the city stops performing. That is where the song begins. I build from the quiet first: a chord that feels unfinished, a drum that leaves enough space for the truth, a vocal that does not rush to prove itself. Luxury is not excess here. Luxury is restraint. It is knowing which feeling deserves the spotlight and which one should stay in shadow.",
    cover_url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop",
    published: true,
    created_at: "2026-01-12T10:00:00Z"
  },
  {
    id: "post-2",
    title: "Notes from the Listening Room",
    slug: "notes-from-the-listening-room",
    excerpt: "A dispatch for the fans who collect feelings like rare vinyl.",
    content:
      "The listening room is for the ones who want the first breath of a song, not only the polished final frame. Some records arrive fully dressed. Others arrive barefoot, still shaking from the dream. I want you close enough to hear both.",
    cover_url: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?q=80&w=1200&auto=format&fit=crop",
    published: true,
    created_at: "2026-01-03T10:00:00Z"
  }
];

export const demoTourDates: TourDate[] = [
  {
    id: "tour-1",
    city: "Los Angeles",
    venue: "The Velvet Room",
    event_date: "2026-03-21T20:00:00Z",
    ticket_url: "https://example.com/tickets"
  },
  {
    id: "tour-2",
    city: "London",
    venue: "Candlelight Sessions",
    event_date: "2026-04-10T20:00:00Z",
    ticket_url: "https://example.com/tickets"
  },
  {
    id: "tour-3",
    city: "Cape Town",
    venue: "Afterglow Hall",
    event_date: "2026-05-02T20:00:00Z",
    ticket_url: "https://example.com/tickets"
  }
];

export const demoStoreItems: StoreItem[] = [
  {
    id: "store-1",
    name: "Midnight Mercy Vinyl",
    description: "Limited smoke-black pressing with handwritten lyric insert.",
    image_url: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=1200&auto=format&fit=crop",
    price: 48,
    external_url: null,
    status: "coming_soon"
  },
  {
    id: "store-2",
    name: "Burgundy Room Hoodie",
    description: "Heavyweight fleece, tonal embroidery, oversized silhouette.",
    image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop",
    price: 92,
    external_url: null,
    status: "coming_soon"
  },
  {
    id: "store-3",
    name: "After Rain Candle",
    description: "Rosewood, wet concrete, vanilla smoke, and champagne musk.",
    image_url: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=1200&auto=format&fit=crop",
    price: 38,
    external_url: null,
    status: "coming_soon"
  },
  {
    id: "store-4",
    name: "Still Feel Everything Poster",
    description: "Museum-grade print from the cinematic album world.",
    image_url: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?q=80&w=1200&auto=format&fit=crop",
    price: 34,
    external_url: null,
    status: "coming_soon"
  }
];

export const demoFans: FanEmail[] = [];
export const demoBookings: BookingRequest[] = [];
