"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { manualBookSchema, reviewSchema } from "@/lib/validation";
import { ReadStatus } from "@prisma/client";
import type { NormalizedBook } from "@/lib/books-api";

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Not authenticated");
  return session.user.id;
}

//Adds a book found via the external search API to the user's library.

export async function addBookFromSearch(book: NormalizedBook) {
  const userId = await requireUserId();

  const dbBook = await prisma.book.upsert({
    where: { externalId_source: { externalId: book.externalId, source: book.source } },
    update: {},
    create: {
      externalId: book.externalId,
      source: book.source,
      title: book.title,
      author: book.author,
      coverUrl: book.coverUrl,
      pageCount: book.pageCount,
      description: book.description,
    },
  });

  await prisma.bookEntry.upsert({
    where: { userId_bookId: { userId, bookId: dbBook.id } },
    update: {},
    create: { userId, bookId: dbBook.id, status: ReadStatus.WANT_TO_READ },
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/book/${dbBook.id}`);
}

//Adds a book the user typed in by hand, used when search can't find it.

export async function addManualBook(formData: FormData) {
  const userId = await requireUserId();

  const parsed = manualBookSchema.safeParse({
    title: formData.get("title"),
    author: formData.get("author"),
    coverUrl: formData.get("coverUrl"),
    pageCount: formData.get("pageCount") || undefined,
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the form and try again." };
  }

  const { title, author, coverUrl, pageCount, description } = parsed.data;

  const dbBook = await prisma.book.create({
    data: {
      source: "manual",
      title,
      author,
      coverUrl: coverUrl || null,
      pageCount: pageCount ?? null,
      description: description || null,
    },
  });

  await prisma.bookEntry.create({
    data: { userId, bookId: dbBook.id, status: ReadStatus.WANT_TO_READ },
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/book/${dbBook.id}`);
}

export async function updateBookEntry(
  bookEntryId: string,
  data: { status?: ReadStatus; isPublic?: boolean }
) {
  const userId = await requireUserId();

  const entry = await prisma.bookEntry.findUnique({ where: { id: bookEntryId } });
  if (!entry || entry.userId !== userId) throw new Error("Not found");

  const updateData: {
    status?: ReadStatus;
    isPublic?: boolean;
    startedAt?: Date;
    finishedAt?: Date;
  } = { ...data };

  if (data.status === ReadStatus.CURRENTLY_READING && !entry.startedAt) {
    updateData.startedAt = new Date();
  }
  if (data.status === ReadStatus.READ && !entry.finishedAt) {
    updateData.finishedAt = new Date();
  }

  await prisma.bookEntry.update({ where: { id: bookEntryId }, data: updateData });

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/book/${entry.bookId}`);
}

export async function deleteBookEntry(bookEntryId: string) {
  const userId = await requireUserId();

  const entry = await prisma.bookEntry.findUnique({ where: { id: bookEntryId } });
  if (!entry || entry.userId !== userId) throw new Error("Not found");

  await prisma.bookEntry.delete({ where: { id: bookEntryId } });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function upsertReview(bookEntryId: string, formData: FormData) {
  const userId = await requireUserId();

  const entry = await prisma.bookEntry.findUnique({ where: { id: bookEntryId } });
  if (!entry || entry.userId !== userId) throw new Error("Not found");

  const parsed = reviewSchema.safeParse({
    rating: formData.get("rating"),
    text: formData.get("text"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the form and try again." };
  }

  await prisma.review.upsert({
    where: { bookEntryId },
    update: parsed.data,
    create: { bookEntryId, ...parsed.data },
  });

  revalidatePath(`/dashboard/book/${entry.bookId}`);
  return {};
}
