import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { RatingInput } from "@/components/book/RatingInput";

export default async function PublicReviewPage({
  params,
}: {
  params: Promise<{ username: string; reviewId: string }>;
}) {
  const { username, reviewId } = await params;

  const review = await prisma.review.findUnique({
    where: { id: reviewId },
    include: {
      bookEntry: {
        include: { book: true, user: { select: { username: true } } },
      },
    },
  });

  /*Visible only if it belongs to this username and the parent entry is
  public, review visibility inherits from the BookEntry by design.*/

  if (!review || review.bookEntry.user.username !== username || !review.bookEntry.isPublic) {
    notFound();
  }

  const { book } = review.bookEntry;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link
        href={`/u/${username}`}
        className="text-sm text-ink-muted hover:text-ink focus-visible:outline-none"
      >
        ← @{username}&apos;s profile
      </Link>

      <div className="mt-6 flex gap-5">
        <div className="relative aspect-[2/3] w-28 flex-shrink-0 overflow-hidden rounded-lg bg-surface-raised">
          {book.coverUrl ? (
            <Image src={book.coverUrl} alt="" fill sizes="112px" className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center p-2 text-center font-display text-xs text-ink-muted">
              {book.title}
            </div>
          )}
        </div>
        <div>
          <h1 className="font-display text-xl font-semibold text-ink">{book.title}</h1>
          <p className="text-sm text-ink-muted">{book.author}</p>
          <div className="mt-2">
            <RatingInput value={review.rating} readOnly />
          </div>
        </div>
      </div>

      <p className="mt-6 whitespace-pre-wrap text-sm leading-relaxed text-ink">{review.text}</p>
    </div>
  );
}
