"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";

export function OAuthButtons() {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  async function handleSignIn(provider: "google" | "github") {
    setLoadingProvider(provider);
    try {
      await signIn(provider, { callbackUrl: "/dashboard" });
    } finally {
      setLoadingProvider(null);
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <Button
        type="button"
        variant="secondary"
        loading={loadingProvider === "google"}
        disabled={loadingProvider !== null}
        onClick={() => handleSignIn("google")}
      >
        Continue with Google
      </Button>
      <Button
        type="button"
        variant="secondary"
        loading={loadingProvider === "github"}
        disabled={loadingProvider !== null}
        onClick={() => handleSignIn("github")}
      >
        Continue with GitHub
      </Button>
    </div>
  );
}
