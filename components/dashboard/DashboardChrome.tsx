"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Activity, LayoutDashboard, Menu, Settings, X, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import SignOutButton from "./SignOutButton";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard#projects", label: "Projects", icon: Zap },
  { href: "/dashboard#activity", label: "Activity", icon: Activity },
  { href: "/dashboard#settings", label: "Settings", icon: Settings },
];

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {nav.map((item) => {
        const active = item.href === "/dashboard" && pathname === "/dashboard";
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              active
                ? "border border-violet-400/30 bg-violet-500/15 text-white shadow-[0_0_24px_-12px_rgba(139,92,246,0.9)]"
                : "border border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function useEmail() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return email;
}

function UserCard() {
  const email = useEmail();
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <p className="text-xs font-medium text-slate-400">Signed in as</p>
      <p className="mt-1 truncate text-sm font-semibold text-white">
        {email ?? "…"}
      </p>
      <div className="mt-3">
        <SignOutButton />
      </div>
    </div>
  );
}

export default function DashboardChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* sidebar — desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/10 bg-panel/80 p-5 backdrop-blur-xl lg:flex">
        <Link href="/" className="mb-8 flex items-center gap-2.5 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5">
            <Zap className="h-4.5 w-4.5 text-violet-300" strokeWidth={2.4} />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            nexus<span className="text-violet-400">.</span>
          </span>
        </Link>

        <NavItems />

        <div className="mt-auto space-y-3">
          <UserCard />
          <p className="mono px-1 text-[10px] text-slate-600">
            nexus v1.0 · eu-west-1
          </p>
        </div>
      </aside>

      {/* mobile topbar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-ink/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/5">
            <Zap className="h-4 w-4 text-violet-300" strokeWidth={2.4} />
          </span>
          <span className="font-bold text-white">nexus.</span>
        </Link>
        <button
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5"
        >
          {mobileOpen ? (
            <X className="h-4.5 w-4.5 text-slate-300" />
          ) : (
            <Menu className="h-4.5 w-4.5 text-slate-300" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/10 bg-panel px-4 py-4 lg:hidden">
          <NavItems onNavigate={() => setMobileOpen(false)} />
          <div className="mt-4">
            <UserCard />
          </div>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
