import { CalendarDays, Headphones, Mail, PenLine } from "lucide-react";

export function AdminStats({ stats }: { stats: { fans: number; upcomingShows: number; publishedPosts: number; activeListeningItems: number } }) {
  const items = [
    { label: "Total fans", value: stats.fans, icon: Mail },
    { label: "Upcoming shows", value: stats.upcomingShows, icon: CalendarDays },
    { label: "Published posts", value: stats.publishedPosts, icon: PenLine },
    { label: "Active listening items", value: stats.activeListeningItems, icon: Headphones }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="rounded-[1.5rem] border border-champagne/12 bg-cream/[0.04] p-5">
          <Icon className="text-champagne" size={20} />
          <p className="mt-5 text-3xl font-semibold text-cream">{value}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-cream/45">{label}</p>
        </div>
      ))}
    </div>
  );
}
