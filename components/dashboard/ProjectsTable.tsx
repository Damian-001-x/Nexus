"use client";

import { useState } from "react";
import { Loader2, Pause, Play, Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Project } from "@/lib/types";

const statusStyles: Record<Project["status"], string> = {
  active: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  paused: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  archived: "border-slate-400/30 bg-slate-400/10 text-slate-400",
};

const nextStatus: Record<Project["status"], Project["status"]> = {
  active: "paused",
  paused: "archived",
  archived: "active",
};

function healthColor(h: number) {
  if (h >= 85) return "text-emerald-300";
  if (h >= 65) return "text-amber-300";
  return "text-rose-300";
}

export default function ProjectsTable({
  projects,
  onChanged,
}: {
  projects: Project[];
  onChanged?: () => void | Promise<void>;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);

  async function addProject(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    const supabase = createClient();
    await supabase
      .from("nexus_projects")
      .insert({ name: name.trim(), description: description.trim() });
    setName("");
    setDescription("");
    setBusy(false);
    await onChanged?.();
  }

  async function removeProject(id: string) {
    const supabase = createClient();
    await supabase.from("nexus_projects").delete().eq("id", id);
    await onChanged?.();
  }

  async function cycleStatus(p: Project) {
    const supabase = createClient();
    await supabase
      .from("nexus_projects")
      .update({ status: nextStatus[p.status] })
      .eq("id", p.id);
    await onChanged?.();
  }

  return (
    <div
      id="projects"
      className="glass scroll-mt-24 rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">Projects</h2>
          <p className="text-xs text-slate-500">
            {projects.length} total · click status to cycle
          </p>
        </div>
      </div>

      <form onSubmit={addProject} className="mb-5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            required
            maxLength={80}
            placeholder="Project name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field sm:flex-1"
          />
          <input
            maxLength={140}
            placeholder="What does it do? (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field sm:flex-[2]"
          />
          <button
            type="submit"
            disabled={busy || !name.trim()}
            className="btn-primary !rounded-xl !px-4 !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Plus className="h-4 w-4" /> Add
              </>
            )}
          </button>
        </div>
      </form>

      <div className="space-y-2.5">
        {projects.length === 0 && (
          <p className="rounded-xl border border-dashed border-white/15 px-4 py-8 text-center text-sm text-slate-500">
            No projects yet — add your first one above.
          </p>
        )}

        {projects.map((p) => (
          <div
            key={p.id}
            className="group flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-violet-400/30 hover:bg-white/[0.05]"
          >
            <button
              onClick={() => cycleStatus(p)}
              title="Cycle status"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:text-white"
            >
              {p.status === "active" ? (
                <Play className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-amber-400" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {p.name}
              </p>
              <p className="truncate text-xs text-slate-500">
                {p.description || "No description"}
              </p>
            </div>

            <span
              className={`mono rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${statusStyles[p.status]}`}
            >
              {p.status}
            </span>

            <span className={`mono w-14 text-right text-sm font-semibold ${healthColor(p.health)}`}>
              {p.health}%
            </span>

            <button
              onClick={() => removeProject(p.id)}
              aria-label={`Delete ${p.name}`}
              className="grid h-8 w-8 place-items-center rounded-lg text-slate-600 opacity-0 transition hover:bg-rose-500/10 hover:text-rose-400 group-hover:opacity-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
