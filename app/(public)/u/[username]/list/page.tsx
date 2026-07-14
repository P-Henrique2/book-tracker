import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BookCard } from "@/components/book/BookCard";
import { ReadStatus } from "@prisma/client";

const TABS: { value: ReadStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "CURRENTLY_READING", label: "Reading" },
  { value: "WANT_TO_READ", label: "Want to read" },
  { value: "READ", label: "Read" },
];

export default async function PublicListPage({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { username } = await params;
  const { status } = await searchParams;
  const activeTab = (status as ReadStatus | undefined) ?? "ALL";

  const user = await prisma.user.findUnique({ where: { username }, select: { id: true, username: true } });
  if (!user) notFound();

  const entries = await prisma.bookEntry.findMany({
    where: {
      userId: user.id,
      isPublic: true,
      ...(activeTab !== "ALL" ? { status: activeTab } : {}),
    },
    include: { book: true, review: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl font-semibold text-ink">@{user.username}&apos;s shelf</h1>

      <div className="mt-6 flex gap-1 border-b border-border">
        {TABS.map((tab) => (
          <a
            key={tab.value}
            href={tab.value === "ALL" ? `/u/${username}/list` : `/u/${username}/list?status=${tab.value}`}
            className={`border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none ${
              activeTab === tab.value
                ? "border-primary text-ink"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>

      {entries.length === 0 ? (
        <p className="mt-10 text-sm text-ink-muted">Nothing public in this category.</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {entries.map((entry) => (
            <BookCard
              key={entry.id}
              href={entry.review ? `/u/${username}/review/${entry.review.id}` : `/u/${username}/list`}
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
