import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";

export async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-ink">
          BookTrack
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          {session?.user ? (
            <>
              <Link
                href="/dashboard"
                className="hidden text-sm text-ink-muted transition-colors hover:text-ink sm:inline focus-visible:outline-none"
              >
                My library
              </Link>
              <Link
                href="/dashboard/settings"
                className="hidden text-sm text-ink-muted transition-colors hover:text-ink sm:inline focus-visible:outline-none"
              >
                Settings
              </Link>
              <ThemeToggle />
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <Button type="submit" variant="ghost">
                  Sign out
                </Button>
              </form>
            </>
          ) : (
            <>
              <ThemeToggle />
              <Link href="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link href="/register">
                <Button variant="primary">Sign up</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
