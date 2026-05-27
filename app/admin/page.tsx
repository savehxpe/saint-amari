import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = { title: "Admin | SAINT AMARI", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <AdminShell />;
}
