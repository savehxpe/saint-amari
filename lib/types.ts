export type Release = {
  id: string;
  title: string;
  cover_url: string | null;
  release_date: string | null;
  story: string | null;
  spotify_url: string | null;
  apple_url: string | null;
  youtube_url: string | null;
  created_at?: string;
};

export type ListeningRoomItem = {
  id: string;
  title: string;
  description: string | null;
  audio_preview_url: string | null;
  image_url: string | null;
  active: boolean;
  created_at?: string;
};

export type FanEmail = {
  id: string;
  email: string;
  source: string | null;
  created_at: string;
};

export type JournalPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_url: string | null;
  published: boolean;
  created_at: string;
};

export type TourDate = {
  id: string;
  city: string | null;
  venue: string | null;
  event_date: string | null;
  ticket_url: string | null;
  created_at?: string;
};

export type StoreItem = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  price: number | null;
  external_url: string | null;
  status: string | null;
  created_at?: string;
};

export type BookingRequest = {
  id: string;
  name: string | null;
  email: string | null;
  company: string | null;
  event_type: string | null;
  budget: string | null;
  message: string | null;
  created_at: string;
};

export type SiteTable =
  | "releases"
  | "listening_room_items"
  | "fan_emails"
  | "journal_posts"
  | "tour_dates"
  | "store_items"
  | "booking_requests";
