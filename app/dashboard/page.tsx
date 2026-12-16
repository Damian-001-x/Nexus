"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, Cpu, Layers, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ProjectsTable from "@/components/dashboard/ProjectsTable";
import MetricChart from "@/components/dashboard/MetricChart";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import type { ActivityItem, Metric, Project } from "@/lib/types";

type DashboardData = {
  projects: Project[];
  metrics: Metric[];
  activity: ActivityItem[];
  email: string;
};

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function Skeleton() {
  return (
    <div className="space-y-6">
      <div className="h-24 w-full animate-pulse rounded-2xl bg-white/5" />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-72 animate-pulse rounded-2xl bg-white/5 lg:col-span-2" />
        <div className="h-72 animate-pulse rounded-2xl bg-white/5" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    const [projectsRes, metricsRes, activityRes] = await Promise.all([
      supabase
        .from("nexus_projects")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("nexus_metrics")
        .select("*")
        .order("day", { ascending: true }),
      supabase
        .from("nexus_activity")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(7),
    ]);

    if (projectsRes.error) {
      setError(projectsRes.error.message);
      return;
    }

    setError(null);
    setData({
      projects: (projectsRes.data ?? []) as Project[],
      metrics: (metricsRes.data ?? []) as Metric[],
      activity: (activityRes.data ?? []) as ActivityItem[],
      email: user.email ?? "operator",
    });
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (!data) {
    return error ? (
      <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-6 text-sm text-rose-300">
        {error}{" "}
        <button onClick={loadData} className="font-semibold underline">
          Retry
        </button>
      </div>
    ) : (
      <Skeleton />
    );
  }

  const { projects, metrics, activity, email } = data;

  const activeCount = projects.filter((p) => p.status === "active").length;
  const avgHealth = projects.length
    ? Math.round(projects.reduce((s, p) => s + p.health, 0) / projects.length)
    : 0;
  const events7d = metrics.slice(-7).reduce((s, m) => s + m.events, 0);
  const deploys = activity.filter((a) => a.kind === "deploy").length;

  const stats = [
    {
      label: "Events · 7 days",
      value: events7d.toLocaleString(),
      hint: "across all services",
      icon: Activity,
      accent: "text-cyan-300 border-cyan-400/25 bg-cyan-400/10",
    },
    {
      label: "Active projects",
      value: `${activeCount} / ${projects.length}`,
      hint: "running right now",
      icon: Layers,
      accent: "text-violet-300 border-violet-400/25 bg-violet-400/10",
    },
    {
      label: "Fleet health",
      value: `${avgHealth}%`,
      hint: "average across fleet",
      icon: Cpu,
      accent:
        avgHealth >= 85
          ? "text-emerald-300 border-emerald-400/10 bg-emerald-400/10"
          : "text-amber-300 border-amber-400/25 bg-amber-400/10",
    },
    {
      label: "Recent deploys",
      value: String(deploys),
      hint: "in activity feed",
      icon: Zap,
      accent: "text-pink-300 border-pink-400/25 bg-pink-400/10",
    },
  ];

  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const emailName = email.split("@")[0];

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono text-xs uppercase tracking-[0.2em] text-violet-400">
            {dateLabel}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {greeting()}, <span className="text-gradient">{emailName}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s what your fleet is doing right now.
          </p>
        </div>
        <div className="mono flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs text-emerald-300">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald-400" />
          all systems operational
        </div>
      </div>

      {/* stat cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="glass rounded-2xl p-4 transition hover:border-violet-400/30 sm:p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">{s.label}</p>
              <span
                className={`grid h-8 w-8 place-items-center rounded-lg border ${s.accent}`}
              >
                <s.icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mono mt-3 text-2xl font-bold text-white sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-1 text-[11px] text-slate-600">{s.hint}</p>
          </div>
        ))}
      </div>

      {/* chart + status */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MetricChart metrics={metrics} />
        </div>

        <div className="glass rounded-2xl p-5 sm:p-6">
          <h2 className="text-base font-semibold text-white">System status</h2>
          <p className="text-xs text-slate-500">Live service checks</p>

          <ul className="mt-5 space-y-4">
            {[
              { name: "API gateway", status: "Operational" },
              { name: "Edge network", status: "Operational" },
              { name: "Event pipeline", status: "Operational" },
              { name: "Auth service", status: "Operational" },
            ].map((svc) => (
              <li
                key={svc.name}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">{svc.name}</p>
                  <p className="text-xs text-slate-500">{svc.status}</p>
                </div>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
              </li>
            ))}
          </ul>

          <div
            id="settings"
            className="mt-5 scroll-mt-24 rounded-xl border border-violet-400/25 bg-violet-500/10 p-4"
          >
            <p className="text-sm font-semibold text-violet-200">
              Operator settings
            </p>
            <p className="mt-1 text-xs leading-relaxed text-violet-300/70">
              Region: eu-west-1 · retention: 90d · alerts: Slack + email. Full
              settings ship in v1.1.
            </p>
          </div>
        </div>
      </div>

      {/* projects + activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProjectsTable projects={projects} onChanged={loadData} />
        </div>
        <ActivityFeed activity={activity} />
      </div>
    </div>
  );
}
