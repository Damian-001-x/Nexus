"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
};

/* ------------------------------ HERO ------------------------------ */

function DashboardPreview() {
  const bars = [38, 55, 42, 70, 58, 82, 64, 91, 74, 88, 67, 95];
  return (
    <div className="glass-strong neon-border relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(124,58,237,0.55)]">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="mono ml-3 truncate text-xs text-slate-500">
          nexus://command-deck
        </span>
        <span className="mono ml-auto flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald-400" />
          LIVE
        </span>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-3">
        {[
          { label: "Requests / min", value: "48.2k", delta: "+12.4%" },
          { label: "p95 latency", value: "38ms", delta: "-6.1%" },
          { label: "Error rate", value: "0.02%", delta: "-0.4%" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className="mono mt-1 text-2xl font-semibold text-white">{s.value}</p>
            <p className="mono mt-1 text-xs text-emerald-400">{s.delta}</p>
          </div>
        ))}
      </div>

      <div className="px-5 pb-5">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">
              Global traffic · last 12h
            </p>
            <p className="mono text-xs text-cyan-300">eu-west-1 · primary</p>
          </div>
          <div className="flex h-24 items-end gap-1.5">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.5 + i * 0.06, duration: 0.5, ease: "easeOut" }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-600/70 via-cyan-400/80 to-cyan-200/90"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
      {/* aurora orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.35),transparent_60%)] blur-2xl" />
        <div
          className="animate-aurora absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28),transparent_65%)] blur-2xl"
          style={{ animationDelay: "-8s" }}
        />
        <div
          className="animate-aurora absolute top-40 left-[6%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.22),transparent_65%)] blur-2xl"
          style={{ animationDelay: "-14s" }}
        />
        <div className="grid-fade absolute inset-0" />
      </div>

      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="text-center"
        >
          <motion.div variants={fadeUp} className="mb-6 flex justify-center">
            <span className="mono inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              NEXUS 1.0 — NOW IN ORBIT
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mx-auto max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl"
          >
            Ship at the <span className="text-gradient">speed of thought</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Nexus is the mission control for modern product teams — deploy,
            observe, and scale every service from one dark, beautiful command
            deck.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/signup" className="btn-primary">
              Start free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/login" className="btn-ghost">
              Open live dashboard
            </Link>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mono mt-5 text-xs text-slate-600"
          >
            no credit card · free forever tier · deploys in 30s
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
          className="mt-16"
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------ STATS ------------------------------ */

const stats = [
  { value: "12,400+", label: "engineers on board" },
  { value: "99.99%", label: "platform uptime" },
  { value: "38ms", label: "p95 global latency" },
  { value: "35", label: "edge regions" },
];

export function Stats() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="mono text-3xl font-bold text-white">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------- FEATURES ---------------------------- */

const features = [
  {
    icon: Activity,
    title: "Realtime telemetry",
    body: "Stream every metric with sub-50ms propagation. Charts that feel alive because they are.",
    accent: "text-violet-300",
  },
  {
    icon: Globe2,
    title: "Edge deploys",
    body: "Push to 35 regions with one command. Instant rollbacks, zero downtime, ever.",
    accent: "text-cyan-300",
  },
  {
    icon: ShieldCheck,
    title: "Zero-trust security",
    body: "SSO, audit logs, and automatic secret rotation — locked down by default.",
    accent: "text-pink-300",
  },
  {
    icon: Layers,
    title: "Infinite scale",
    body: "Autoscaling compute that grows with your traffic and sleeps when it doesn't.",
    accent: "text-emerald-300",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    body: "Chain jobs, alerts, and approvals into pipelines your whole team can read.",
    accent: "text-amber-300",
  },
  {
    icon: Sparkles,
    title: "Beautiful by default",
    body: "A command deck your team will actually enjoy opening every single morning.",
    accent: "text-violet-300",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything on <span className="text-gradient">one deck</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Replace five scattered tools with a single, gorgeous command center.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
              className="glass group rounded-2xl p-6 transition duration-300 hover:border-violet-400/40 hover:bg-white/[0.06]"
            >
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 transition group-hover:shadow-[0_0_26px_-8px_rgba(139,92,246,0.9)]">
                <f.icon className={`h-5 w-5 ${f.accent}`} strokeWidth={2} />
              </span>
              <h3 className="text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- HOW IT WORKS --------------------------- */

const steps = [
  {
    n: "01",
    title: "Connect",
    body: "Link your repos and services in under a minute. Nexus maps your topology automatically.",
  },
  {
    n: "02",
    title: "Observe",
    body: "Live metrics, logs, and traces land on one deck — no context switching, ever.",
  },
  {
    n: "03",
    title: "Automate",
    body: "Ship pipelines, alerts, and rollbacks that run themselves while you sleep.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mono text-xs uppercase tracking-[0.25em] text-pink-400">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Three steps to <span className="text-gradient">liftoff</span>
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent md:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="glass relative rounded-2xl p-6"
            >
              <span className="mono inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
                STEP {s.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- PRICING ----------------------------- */

const tiers = [
  {
    name: "Launch",
    price: "$0",
    period: "forever",
    tagline: "For side projects that might just make it.",
    features: [
      "3 active projects",
      "7-day metric retention",
      "Community support",
      "1 team member",
    ],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Scale",
    price: "$29",
    period: "/ month",
    tagline: "For teams shipping to real customers.",
    features: [
      "Unlimited projects",
      "90-day metric retention",
      "Priority support & SSO",
      "Up to 15 team members",
      "Custom alert rules",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Orbit",
    price: "Custom",
    period: "",
    tagline: "For orgs that run the whole galaxy.",
    features: [
      "Dedicated infrastructure",
      "Unlimited retention",
      "24/7 white-glove support",
      "Unlimited seats & SAML",
      "Custom SLAs & audit exports",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mono text-xs uppercase tracking-[0.25em] text-violet-400">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pay for thrust, <span className="text-gradient">not baggage</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Simple plans that scale with you. Cancel anytime.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-2xl p-7 ${
                t.highlighted
                  ? "neon-border bg-violet-500/[0.07] shadow-[0_30px_80px_-40px_rgba(124,58,237,0.8)]"
                  : "glass"
              }`}
            >
              {t.highlighted && (
                <span className="mono absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                {t.name}
              </h3>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="mono text-4xl font-bold text-white">
                  {t.price}
                </span>
                <span className="text-sm text-slate-500">{t.period}</span>
              </p>
              <p className="mt-2 text-sm text-slate-400">{t.tagline}</p>

              <ul className="mt-6 flex-1 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-0.5 text-cyan-400">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/signup"
                className={`mt-7 ${t.highlighted ? "btn-primary" : "btn-ghost"} w-full`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- TESTIMONIALS --------------------------- */

const quotes = [
  {
    quote:
      "We deleted four dashboards the week we moved to Nexus. The team genuinely looks forward to the morning check-in now.",
    name: "Amara Okafor",
    role: "VP Engineering, Lumen",
  },
  {
    quote:
      "Deploys went from a 20-minute ritual to a 30-second non-event. The rollback button alone paid for the year.",
    name: "Diego Ramírez",
    role: "CTO, Fieldwork",
  },
  {
    quote:
      "The only internal tool that gets unsolicited praise in Slack. That's how you know the design is doing something right.",
    name: "Mei Tanaka",
    role: "Head of Platform, Arc",
  },
];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mono text-xs uppercase tracking-[0.25em] text-emerald-400">
            Signal from orbit
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Loved by teams who <span className="text-gradient">ship fast</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="glass flex flex-col rounded-2xl p-6"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="mono grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-xs font-bold text-white">
                  {q.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{q.name}</p>
                  <p className="text-xs text-slate-500">{q.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- FAQ -------------------------------- */

const faqs = [
  {
    q: "Do I need a credit card to start?",
    a: "No. The Launch plan is free forever — connect a repo and you're flying. Upgrade only when you outgrow it.",
  },
  {
    q: "How long does setup take?",
    a: "Most teams are streaming live telemetry in under five minutes. Nexus auto-discovers your services from your git history.",
  },
  {
    q: "Can I bring my existing stack?",
    a: "Yes. Nexus speaks OpenTelemetry, Prometheus, and has first-class SDKs for Node, Go, Python, and Rust.",
  },
  {
    q: "Where is my data hosted?",
    a: "Data is encrypted in transit and at rest, hosted in eu-west-1 by default with US and APAC regions available on Orbit.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-12 text-center">
          <p className="mono text-xs uppercase tracking-[0.25em] text-amber-400">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Clear <span className="text-gradient">airspace</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group glass rounded-xl px-5 py-4 [&::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white">
                {f.q}
                <span className="text-lg font-light text-slate-500 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- CTA -------------------------------- */

export function CTA() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="neon-border relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600/20 via-ink to-cyan-500/15 px-6 py-16 text-center">
          <div
            aria-hidden
            className="animate-aurora absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(139,92,246,0.4),transparent_65%)] blur-2xl"
          />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to take <span className="text-gradient-neon">command</span>?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-400">
            Spin up your workspace in 30 seconds. Your future self — and your
            on-call rotation — will thank you.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/signup" className="btn-primary">
              Launch workspace <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/login" className="btn-ghost">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- FOOTER ------------------------------- */

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/[0.02]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5">
              <Zap className="h-4.5 w-4.5 text-violet-300" strokeWidth={2.4} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              nexus<span className="text-violet-400">.</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            Mission control for modern product teams. Built dark, shipped fast.
          </p>
        </div>

        {[
          {
            title: "Product",
            items: ["Features", "Pricing", "Changelog", "Status"],
          },
          {
            title: "Company",
            items: ["About", "Blog", "Careers", "Contact"],
          },
          {
            title: "Legal",
            items: ["Privacy", "Terms", "Security", "DPA"],
          },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              {col.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {col.items.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-slate-500 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mono mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-slate-600 sm:flex-row">
          <p>© 2026 Nexus Systems Inc. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald-400" />
            all systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
