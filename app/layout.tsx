import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nexus — Mission control for modern teams",
    template: "%s · Nexus",
  },
  description:
    "Nexus is the dark, beautiful command deck for modern product teams — deploy, observe, and scale every service from one place.",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#05060b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-ink text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
