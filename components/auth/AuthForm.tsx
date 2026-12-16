"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowRight, Loader2, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup";

function AuthCard({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    const supabase = createClient();
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        const next = searchParams.get("next") || "/dashboard";
        router.push(next);
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        if (data.session) {
          router.push("/dashboard");
          router.refresh();
        } else {
          setInfo("Check your inbox to confirm your email, then sign in.");
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <Link href="/" className="mb-8 flex items-center justify-center gap-2.5">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5">
          <Zap className="h-5 w-5 text-violet-300" strokeWidth={2.4} />
        </span>
        <span className="text-xl font-bold tracking-tight text-white">
          nexus<span className="text-violet-400">.</span>
        </span>
      </Link>

      <div className="glass-strong neon-border rounded-2xl p-8">
        <h1 className="text-center text-2xl font-bold text-white">
          {isLogin ? "Welcome back" : "Create your workspace"}
        </h1>
        <p className="mt-2 text-center text-sm text-slate-400">
          {isLogin
            ? "Sign in to your command deck"
            : "Free forever. No credit card required."}
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2.5 text-sm text-rose-300">
              {error}
            </p>
          )}
          {info && (
            <p className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-2.5 text-sm text-cyan-300">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                {isLogin ? "Sign in" : "Create workspace"}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {isLogin ? "New to Nexus? " : "Already have a workspace? "}
          <Link
            href={isLogin ? "/signup" : "/login"}
            className="font-semibold text-violet-400 transition hover:text-violet-300"
          >
            {isLogin ? "Create one free" : "Sign in"}
          </Link>
        </p>
      </div>

      <p className="mono mt-6 text-center text-xs text-slate-600">
        secured by supabase · rls on every table
      </p>
    </div>
  );
}

export default function AuthPage({ mode }: { mode: Mode }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.32),transparent_60%)] blur-2xl" />
        <div className="animate-aurora absolute bottom-0 right-[10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),transparent_65%)] blur-2xl" style={{ animationDelay: "-10s" }} />
        <div className="grid-fade absolute inset-0" />
      </div>

      <Suspense>
        <AuthCard mode={mode} />
      </Suspense>
    </main>
  );
}
