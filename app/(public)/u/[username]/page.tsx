import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BookCard } from "@/components/book/BookCard";

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const user = await prisma.user.findUnique({
    where: { username },
    select: {
      username: true,
      name: true,
      bio: true,
      avatarUrl: true,
      bookEntries: {
        where: { isPublic: true },
        include: { book: true, review: true },
        orderBy: { updatedAt: "desc" },
        take: 12,
      },
    },
  });

  if (!user) notFound();

  const publicReviewCount = user.bookEntries.filter((e) => e.review).length;
  const hasPublicContent = user.bookEntries.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">
          {user.name ?? user.username}
        </h1>
        <p className="text-sm text-ink-muted">@{user.username}</p>
        {user.bio && <p className="mt-2 max-w-xl text-sm text-ink-muted">{user.bio}</p>}
      </div>

      {!hasPublicContent ? (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <p className="font-display text-lg text-ink">This profile is private.</p>
          <p className="max-w-sm text-sm text-ink-muted">
            @{user.username} hasn&apos;t shared any books or reviews publicly.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-6 flex items-center gap-4 border-b border-border pb-4">
            <Link
              href={`/u/${user.username}/list`}
              className="text-sm font-medium text-primary hover:text-primary-hover focus-visible:outline-none"
            >
              View full public shelf ({user.bookEntries.length})
            </Link>
            {publicReviewCount > 0 && (
              <span className="text-sm text-ink-muted">{publicReviewCount} public reviews</span>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {user.bookEntries.map((entry) => (
              <BookCard
                key={entry.id}
                href={
                  entry.review
                    ? `/u/${user.username}/review/${entry.review.id}`
                    : `/u/${user.username}/list`
                }
                title={entry.book.title}
                author={entry.book.author}
                coverUrl={entry.book.coverUrl}
                status={entry.status}
                rating={entry.review?.rating}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
