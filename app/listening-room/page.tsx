import type { Metadata } from "next";
import { EmailGate } from "@/components/forms/EmailGate";
import { getListeningRoomItems } from "@/lib/supabase/server";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Listening Room | SAINT AMARI", path: "/listening-room", description: "Private fan listening room for SAINT AMARI previews, lyric notes, and behind-the-song cards." });

export default async function ListeningRoomPage() {
  const items = await getListeningRoomItems();

  return (
    <main className="container-luxe min-h-screen pt-32 pb-24">
      <EmailGate items={items} />
    </main>
  );
}
