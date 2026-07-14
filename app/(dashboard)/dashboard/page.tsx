import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BookCard } from "@/components/book/BookCard";
import { Button } from "@/components/ui/Button";
import { ReadStatus } from "@prisma/client";

const TABS: { value: ReadStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "CURRENTLY_READING", label: "Reading" },
  { value: "WANT_TO_READ", label: "Want to read" },
  { value: "READ", label: "Read" },
];

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await auth();
  const { status } = await searchParams;
  const activeTab = (status as ReadStatus | undefined) ?? "ALL";

  const entries = await prisma.bookEntry.findMany({
    where: {
      userId: session!.user!.id,
      ...(activeTab !== "ALL" ? { status: activeTab } : {}),
    },
    include: { book: true, review: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-semibold text-ink">My library</h1>
        <Link href="/dashboard/add">
          <Button variant="primary">+ Add a book</Button>
        </Link>
      </div>

      <div className="mt-6 flex gap-1 border-b border-border">
        {TABS.map((tab) => (
          <Link
            key={tab.value}
            href={tab.value === "ALL" ? "/dashboard" : `/dashboard?status=${tab.value}`}
            className={`border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none ${
              activeTab === tab.value
                ? "border-primary text-ink"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {entries.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <p className="font-display text-lg text-ink">Nothing here yet.</p>
          <p className="max-w-sm text-sm text-ink-muted">
            Search for a book to add it to this shelf.
          </p>
          <Link href="/dashboard/add" className="mt-2">
            <Button variant="primary">Add a book</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {entries.map((entry) => (
            <BookCard
              key={entry.id}
              href={`/dashboard/book/${entry.bookId}`}
              title={entry.book.title}
              author={entry.book.author}
              coverUrl={entry.book.coverUrl}
              status={entry.status}
              rating={entry.review?.rating}
            />
          ))}
        </div>
      )}
    </div>
  );
}
