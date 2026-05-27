import { RNBHero } from "@/components/sections/RNBHero";
import { LatestRelease } from "@/components/sections/LatestRelease";
import { ListeningRoomPreview } from "@/components/sections/ListeningRoomPreview";
import { JournalPreview } from "@/components/sections/JournalPreview";
import { TourPreview } from "@/components/sections/TourPreview";
import { StorePreview } from "@/components/sections/StorePreview";
import { EmailGate } from "@/components/forms/EmailGate";
import { musicGroupJsonLd } from "@/lib/seo";
import { getJournalPosts, getListeningRoomItems, getReleases, getStoreItems, getTourDates } from "@/lib/supabase/server";

export default async function HomePage() {
  const [releases, posts, dates, storeItems, listeningItems] = await Promise.all([
    getReleases(2),
    getJournalPosts(2),
    getTourDates(3),
    getStoreItems(4),
    getListeningRoomItems()
  ]);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(musicGroupJsonLd) }} />
      <RNBHero />
      <LatestRelease releases={releases} />
      <ListeningRoomPreview />
      <JournalPreview posts={posts} />
      <TourPreview dates={dates} />
      <StorePreview items={storeItems} />
      <section id="newsletter" className="container-luxe py-24">
        <EmailGate items={listeningItems.slice(0, 2)} />
      </section>
    </main>
  );
}
