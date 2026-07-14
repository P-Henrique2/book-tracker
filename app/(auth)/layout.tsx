import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4">
      <Link href="/" className="mb-8 font-display text-xl font-semibold text-ink">
        BookTrack
      </Link>
      <div className="w-full max-w-sm rounded-lg border border-border bg-surface p-8 shadow-sm">
        {children}
      </div>
    </div>
  );
}
