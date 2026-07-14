import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DeleteAccountSection } from "@/components/auth/DeleteAccountSection";

export default async function SettingsPage() {
  const session = await auth();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: session!.user!.id } });

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl font-semibold text-ink">Settings</h1>

      <div className="mt-6 rounded-lg border border-border bg-surface p-5">
        <h2 className="font-display text-lg font-semibold text-ink">Profile</h2>
        <dl className="mt-3 flex flex-col gap-2 text-sm">
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-ink-muted">Username</dt>
            <dd className="text-ink">{user.username}</dd>
          </div>
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-ink-muted">Email</dt>
            <dd className="text-ink">{user.email}</dd>
          </div>
          <div className="flex justify-between pb-1">
            <dt className="text-ink-muted">Public profile</dt>
            <dd>
              <a
                href={`/u/${user.username}`}
                className="text-primary hover:text-primary-hover focus-visible:outline-none"
              >
                /u/{user.username}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6">
        <DeleteAccountSection username={user.username} />
      </div>
    </div>
  );
}
