import { BookSearch } from "@/components/book/BookSearch";
import { ManualBookForm } from "@/components/book/ManualBookForm";

export default function AddBookPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl font-semibold text-ink">Add a book</h1>
      <p className="mt-1 text-sm text-ink-muted">
        Search first. If it isn&apos;t listed, add it by hand below.
      </p>

      <div className="mt-8">
        <BookSearch />
      </div>

      <details className="mt-10 rounded-lg border border-border bg-surface p-4">
        <summary className="cursor-pointer font-display text-sm font-semibold text-ink focus-visible:outline-none">
          Can&apos;t find it? Add manually
        </summary>
        <div className="mt-4">
          <ManualBookForm />
        </div>
      </details>
    </div>
  );
}
