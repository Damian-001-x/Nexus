"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function CallbackFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const code = searchParams.get("code");
    const errorDescription = searchParams.get("error_description");

    (async () => {
      const supabase = createClient();
      try {
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        } else if (errorDescription) {
          throw new Error(errorDescription);
        }
        router.replace("/dashboard");
      } catch {
        setFailed(true);
      }
    })();
  }, [searchParams, router]);

  if (failed) {
    return (
      <div className="mono rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
        Authentication failed —{" "}
        <a href="/login" className="underline">
          try again
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm text-slate-400">
      <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
      Completing sign-in…
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute left-1/2 top-1/3 h-96 w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(139,92,246,0.3),transparent_65%)] blur-2xl" />
        <div className="grid-fade absolute inset-0" />
      </div>
      <Suspense>
        <CallbackFlow />
      </Suspense>
    </main>
  );
}
