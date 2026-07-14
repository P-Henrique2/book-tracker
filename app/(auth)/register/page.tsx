"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser, RegisterState } from "@/app/actions/auth";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { OAuthButtons } from "@/components/auth/OAuthButtons";

const initialState: RegisterState = {};

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerUser, initialState);
  const succeeded = state !== initialState && !state.error && !state.fieldErrors;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink">Create your shelf</h1>
        <p className="mt-1 text-sm text-ink-muted">Free, and private by default.</p>
      </div>

      <OAuthButtons />

      <div className="flex items-center gap-3 text-xs text-ink-muted">
        <span className="h-px flex-1 bg-border" />
        or with email
        <span className="h-px flex-1 bg-border" />
      </div>

      <form action={formAction} className="flex flex-col gap-4">
        <FormField
          label="Username"
          name="username"
          autoComplete="username"
          error={state.fieldErrors?.username}
          disabled={isPending}
          required
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          error={state.fieldErrors?.email}
          disabled={isPending}
          required
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          error={state.fieldErrors?.password}
          disabled={isPending}
          required
        />

        {state.error && <p className="text-sm text-danger">{state.error}</p>}
        {succeeded && <SuccessRedirect />}

        <Button type="submit" loading={isPending} className="mt-2">
          Create account
        </Button>
      </form>

      <p className="text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:text-primary-hover focus-visible:outline-none">
          Log in
        </Link>
      </p>
    </div>
  );
}

function SuccessRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.push("/login?registered=1");
  }, [router]);
  return <p className="text-sm text-primary">Account created — redirecting to login…</p>;
}
