import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute left-1/2 top-1/3 h-96 w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(139,92,246,0.3),transparent_65%)] blur-2xl" />
        <div className="grid-fade absolute inset-0" />
      </div>

      <p className="mono text-8xl font-bold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">
        This sector is empty space
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        The page you&apos;re looking for drifted out of orbit. Let&apos;s get you
        back to the command deck.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Return to base
      </Link>
    </main>
  );
}
