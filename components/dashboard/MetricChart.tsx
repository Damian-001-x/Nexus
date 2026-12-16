"use client";

import { motion } from "framer-motion";
import type { Metric } from "@/lib/types";

export default function MetricChart({ metrics }: { metrics: Metric[] }) {
  const max = Math.max(...metrics.map((m) => m.events), 1);
  const total = metrics.reduce((sum, m) => sum + m.events, 0);
  const last7 = metrics.slice(-7).reduce((sum, m) => sum + m.events, 0);
  const prev7 = metrics
    .slice(-14, -7)
    .reduce((sum, m) => sum + m.events, 0);
  const trend =
    prev7 > 0 ? Math.round(((last7 - prev7) / prev7) * 100) : 0;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            Events · last 14 days
          </h2>
          <p className="text-xs text-slate-500">
            {total.toLocaleString()} events captured
          </p>
        </div>
        <span
          className={`mono rounded-full border px-3 py-1 text-xs font-semibold ${
            trend >= 0
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
              : "border-rose-400/30 bg-rose-400/10 text-rose-300"
          }`}
        >
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}% vs prior week
        </span>
      </div>

      <div className="flex h-44 items-end gap-1.5 sm:gap-2">
        {metrics.map((m, i) => {
          const pct = Math.max((m.events / max) * 100, 4);
          const isLast = i === metrics.length - 1;
          return (
            <div key={m.id} className="group flex h-full flex-1 flex-col justify-end gap-1.5">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
                title={`${m.day}: ${m.events} events`}
                className={`w-full rounded-t-md transition group-hover:brightness-125 ${
                  isLast
                    ? "bg-gradient-to-t from-violet-700 via-cyan-500 to-cyan-300"
                    : "bg-gradient-to-t from-violet-700/60 via-cyan-500/60 to-cyan-300/70"
                }`}
              />
              <span className="mono hidden text-center text-[9px] text-slate-600 sm:block">
                {m.day.slice(5)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
