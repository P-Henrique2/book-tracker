"use client";

import { useState } from "react";
import { addManualBook } from "@/app/actions/books";
import { FormField, FormTextarea } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export function ManualBookForm() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    if (isPending) return;
    setIsPending(true);
    setError(null);

    const result = await addManualBook(formData);

    if (result?.error) {
      setError(result.error);
      setIsPending(false);
    }
    // On success the action redirects, so no need to reset isPending.
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-4">
      <FormField label="Title" name="title" required disabled={isPending} />
      <FormField label="Author" name="author" required disabled={isPending} />
      <FormField
        label="Cover image URL (optional)"
        name="coverUrl"
        type="url"
        disabled={isPending}
      />
      <FormField
        label="Page count (optional)"
        name="pageCount"
        type="number"
        min={1}
        disabled={isPending}
      />
      <FormTextarea label="Description (optional)" name="description" rows={3} disabled={isPending} />
      {error && <p className="text-sm text-danger">{error}</p>}
      <Button type="submit" loading={isPending} className="self-start">
        Add book
      </Button>
    </form>
  );
}
