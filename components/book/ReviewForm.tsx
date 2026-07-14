"use client";

import { useState } from "react";
import { upsertReview } from "@/app/actions/books";
import { RatingInput } from "@/components/book/RatingInput";
import { FormTextarea } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export function ReviewForm({
  bookEntryId,
  initialRating,
  initialText,
}: {
  bookEntryId: string;
  initialRating: number;
  initialText: string;
}) {
  const [rating, setRating] = useState(initialRating);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(formData: FormData) {
    if (isPending) return;
    if (rating === 0) {
      setError("Choose a rating before saving.");
      return;
    }

    setIsPending(true);
    setError(null);
    setSaved(false);

    formData.set("rating", String(rating));
    const result = await upsertReview(bookEntryId, formData);

    setIsPending(false);
    if (result?.error) {
      setError(result.error);
    } else {
      setSaved(true);
    }
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-sm font-medium text-ink">Your rating</p>
        <RatingInput value={rating} onChange={setRating} />
      </div>

      <FormTextarea
        label="Your review"
        name="text"
        rows={6}
        defaultValue={initialText}
        disabled={isPending}
        placeholder="What did you think?"
      />

      {error && <p className="text-sm text-danger">{error}</p>}
      {saved && !error && <p className="text-sm text-primary">Review saved.</p>}

      <Button type="submit" loading={isPending} className="self-start">
        Save review
      </Button>
    </form>
  );
}
