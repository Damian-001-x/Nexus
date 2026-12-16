import type { Metadata } from "next";
import DashboardChrome from "@/components/dashboard/DashboardChrome";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardChrome>{children}</DashboardChrome>;
}
