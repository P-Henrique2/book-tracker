import Image from "next/image";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BookEntryControls } from "@/components/book/BookEntryControls";
import { ReviewForm } from "@/components/book/ReviewForm";

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const session = await auth();
  const { bookId } = await params;

  const entry = await prisma.bookEntry.findUnique({
    where: { userId_bookId: { userId: session!.user!.id, bookId } },
    include: { book: true, review: true },
  });

  if (!entry) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="relative aspect-[2/3] w-40 flex-shrink-0 overflow-hidden rounded-lg bg-surface-raised">
          {entry.book.coverUrl ? (
            <Image src={entry.book.coverUrl} alt="" fill sizes="160px" className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center p-3 text-center font-display text-sm text-ink-muted">
              {entry.book.title}
            </div>
          )}
        </div>

        <div className="flex-1">
          <h1 className="font-display text-2xl font-semibold text-ink">{entry.book.title}</h1>
          <p className="mt-1 text-sm text-ink-muted">{entry.book.author}</p>
          {entry.book.pageCount && (
            <p className="mt-1 font-mono text-xs text-ink-muted">{entry.book.pageCount} pages</p>
          )}
          {entry.book.description && (
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{entry.book.description}</p>
          )}
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-surface p-5">
        <BookEntryControls
          bookEntryId={entry.id}
          initialStatus={entry.status}
          initialIsPublic={entry.isPublic}
        />
      </div>

      {entry.status === "READ" && (
        <div className="mt-6 rounded-lg border border-border bg-surface p-5">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Review</h2>
          <ReviewForm
            bookEntryId={entry.id}
            initialRating={entry.review?.rating ?? 0}
            initialText={entry.review?.text ?? ""}
          />
        </div>
      )}
    </div>
  );
}
