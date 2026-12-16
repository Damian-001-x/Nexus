import { AlertTriangle, Database, Info, KeyRound, Rocket } from "lucide-react";
import type { ActivityItem } from "@/lib/types";

const kindMeta: Record<
  ActivityItem["kind"],
  { icon: React.ComponentType<{ className?: string }>; dot: string; text: string }
> = {
  deploy: { icon: Rocket, dot: "bg-violet-400", text: "text-violet-300" },
  auth: { icon: KeyRound, dot: "bg-cyan-400", text: "text-cyan-300" },
  db: { icon: Database, dot: "bg-emerald-400", text: "text-emerald-300" },
  info: { icon: Info, dot: "bg-slate-400", text: "text-slate-300" },
  alert: { icon: AlertTriangle, dot: "bg-amber-400", text: "text-amber-300" },
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function ActivityFeed({ activity }: { activity: ActivityItem[] }) {
  return (
    <div id="activity" className="glass scroll-mt-24 rounded-2xl p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-white">Activity</h2>
        <p className="text-xs text-slate-500">Latest events across your fleet</p>
      </div>

      <ul className="space-y-4">
        {activity.length === 0 && (
          <li className="text-sm text-slate-500">Nothing yet — check back soon.</li>
        )}
        {activity.map((a) => {
          const meta = kindMeta[a.kind];
          return (
            <li key={a.id} className="flex items-start gap-3">
              <span className="relative mt-1.5">
                <span className={`block h-2 w-2 rounded-full ${meta.dot}`} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-300">
                  {a.message}
                </p>
                <p className="mono mt-1 flex items-center gap-2 text-[10px] uppercase tracking-wider text-slate-600">
                  <meta.icon className={`h-3 w-3 ${meta.text}`} />
                  {a.kind} · {timeAgo(a.created_at)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
