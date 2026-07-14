"use client";

import { useState } from "react";
import { deleteAccount } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";

export function DeleteAccountSection({ username }: { username: string }) {
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const canDelete = confirmText === username;

  async function handleDelete() {
    if (!canDelete || isDeleting) return;
    setIsDeleting(true);
    await deleteAccount();
  }

  return (
    <div className="rounded-lg border border-danger/40 bg-surface p-5">
      <h2 className="font-display text-lg font-semibold text-danger">Delete account</h2>
      <p className="mt-1 text-sm text-ink-muted">
        This permanently deletes your account, your library, and every review you&apos;ve written.
        There&apos;s no undo, and no export — back up anything you want to keep before continuing.
      </p>

      <div className="mt-4 max-w-xs">
        <FormField
          label={`Type "${username}" to confirm`}
          name="confirm"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          disabled={isDeleting}
          autoComplete="off"
        />
      </div>

      <Button
        variant="danger"
        className="mt-4"
        disabled={!canDelete}
        loading={isDeleting}
        onClick={handleDelete}
      >
        Delete my account
      </Button>
    </div>
  );
}
