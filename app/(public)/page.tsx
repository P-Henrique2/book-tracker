import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
        A shelf, a queue, a record
      </p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        Keep track of what you read — and what you thought of it.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
        Log books you want to read, mark your progress, and write reviews when you finish.
        Your shelf is private by default &mdash; share only what you choose.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/register">
          <Button variant="primary" className="px-6 py-3 text-base">
            Start your shelf
          </Button>
        </Link>
        <Link href="/login">
          <Button variant="secondary" className="px-6 py-3 text-base">
            Log in
          </Button>
        </Link>
      </div>

      <dl className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-3">
        <div>
          <dt className="font-display text-lg font-semibold text-ink">Want to read</dt>
          <dd className="mt-1 text-sm text-ink-muted">
            Search by title and save books for later, or add one by hand if it&apos;s not listed.
          </dd>
        </div>
        <div>
          <dt className="font-display text-lg font-semibold text-ink">Currently reading</dt>
          <dd className="mt-1 text-sm text-ink-muted">
            Move a book here when you start it, so your shelf shows what&apos;s active.
          </dd>
        </div>
        <div>
          <dt className="font-display text-lg font-semibold text-ink">Read</dt>
          <dd className="mt-1 text-sm text-ink-muted">
            Rate it, write a review, and decide whether to keep it private or share it.
          </dd>
        </div>
      </dl>
    </div>
  );
}
