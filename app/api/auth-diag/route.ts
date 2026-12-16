import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function strip(json: Record<string, unknown> | null) {
  if (!json || typeof json !== "object") return json;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(json)) {
    out[k] =
      k === "access_token" || k === "refresh_token" ? "[redacted]" : v;
  }
  return out;
}

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const results: Record<string, unknown> = {};

  // 1. GoTrue health
  try {
    const r = await fetch(`${url}/auth/v1/health`, {
      headers: { apikey: key! },
      cache: "no-store",
    });
    results.health = { status: r.status, body: await r.json().catch(() => null) };
  } catch (e) {
    results.health = { error: e instanceof Error ? e.message : String(e) };
  }

  // 2. Exact password-grant the browser runs on login
  let accessToken: string | null = null;
  try {
    const r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: key!, "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "pilot@nexus.app",
        password: "Nexus-Launch-2026",
      }),
      cache: "no-store",
    });
    const body = await r.json().catch(() => null);
    if (body && typeof body === "object" && "access_token" in body) {
      accessToken = (body as { access_token: string }).access_token;
    }
    results.login = { status: r.status, body: strip(body) };
  } catch (e) {
    results.login = { error: e instanceof Error ? e.message : String(e) };
  }

  // 2a. Discriminator: wrong password for pilot → 400 means lookup works,
  // 500 means the user lookup itself fails on this row
  try {
    const r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: key!, "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "pilot@nexus.app",
        password: "definitely-wrong-password-123",
      }),
      cache: "no-store",
    });
    const body = await r.json().catch(() => null);
    results.loginPilotWrongPw = { status: r.status, body: strip(body) };
  } catch (e) {
    results.loginPilotWrongPw = {
      error: e instanceof Error ? e.message : String(e),
    };
  }

  // 2b. A/B: password grant for a GoTrue-created user (cost-10 hash)
  try {
    const r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: key!, "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "diag-1797418932823@nexus.app",
        password: "DiagPass123!",
      }),
      cache: "no-store",
    });
    const body = await r.json().catch(() => null);
    results.loginControl = { status: r.status, body: strip(body) };
  } catch (e) {
    results.loginControl = { error: e instanceof Error ? e.message : String(e) };
  }

  // 3. Signup path (what "Create one free" runs)
  try {
    const email = `diag-${Date.now()}@nexus.app`;
    const r = await fetch(`${url}/auth/v1/signup`, {
      method: "POST",
      headers: { apikey: key!, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: "DiagPass123!" }),
      cache: "no-store",
    });
    const body = await r.json().catch(() => null);
    results.signup = { status: r.status, email, body: strip(body) };
  } catch (e) {
    results.signup = { error: e instanceof Error ? e.message : String(e) };
  }

  // 4. Authenticated data path (dashboard query with the login token)
  if (accessToken) {
    try {
      const r = await fetch(
        `${url}/rest/v1/nexus_projects?select=id,name,status,health&order=created_at.desc`,
        {
          headers: {
            apikey: key!,
            Authorization: `Bearer ${accessToken}`,
          },
          cache: "no-store",
        }
      );
      const body = await r.json().catch(() => null);
      results.dashboardQuery = { status: r.status, body };
    } catch (e) {
      results.dashboardQuery = {
        error: e instanceof Error ? e.message : String(e),
      };
    }
  }

  return NextResponse.json(results, {
    headers: { "Cache-Control": "no-store" },
  });
}
