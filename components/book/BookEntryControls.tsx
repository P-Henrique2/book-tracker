"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ReadStatus } from "@prisma/client";
import { updateBookEntry, deleteBookEntry } from "@/app/actions/books";
import { Button } from "@/components/ui/Button";

const STATUS_OPTIONS: { value: ReadStatus; label: string }[] = [
  { value: "WANT_TO_READ", label: "Want to read" },
  { value: "CURRENTLY_READING", label: "Currently reading" },
  { value: "READ", label: "Read" },
];

export function BookEntryControls({
  bookEntryId,
  initialStatus,
  initialIsPublic,
}: {
  bookEntryId: string;
  initialStatus: ReadStatus;
  initialIsPublic: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [isPublic, setIsPublic] = useState(initialIsPublic);
  const [isPending, startTransition] = useTransition();
  const [isDeleting, setIsDeleting] = useState(false);

  function handleStatusChange(next: ReadStatus) {
    setStatus(next);
    startTransition(async () => {
      await updateBookEntry(bookEntryId, { status: next });
      router.refresh();
    });
  }

  function handleVisibilityToggle() {
    const next = !isPublic;
    setIsPublic(next);
    startTransition(async () => {
      await updateBookEntry(bookEntryId, { isPublic: next });
      router.refresh();
    });
  }

  async function handleDelete() {
    if (!confirm("Remove this book from your library? This can't be undone.")) return;
    setIsDeleting(true);
    await deleteBookEntry(bookEntryId);
  }

  const busy = isPending || isDeleting;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="mb-2 text-sm font-medium text-ink">Status</p>
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              disabled={busy}
              onClick={() => handleStatusChange(opt.value)}
              aria-pressed={status === opt.value}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors
                focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-55
                ${
                  status === opt.value
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-ink-muted hover:border-primary hover:text-ink"
                }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm text-ink">
        <input
          type="checkbox"
          checked={isPublic}
          disabled={busy}
          onChange={handleVisibilityToggle}
          className="h-4 w-4 rounded border-border accent-[var(--color-primary)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-55"
        />
        Make this entry and its review public
      </label>
      <p className="-mt-3 text-xs text-ink-muted">
        Public entries appear on your profile page and can be viewed without an account.
      </p>

      <Button variant="danger" disabled={busy} loading={isDeleting} onClick={handleDelete} className="self-start">
        Remove from library
      </Button>
    </div>
  );
}
