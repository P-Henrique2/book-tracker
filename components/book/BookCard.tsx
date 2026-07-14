import Image from "next/image";
import Link from "next/link";
import { ReadStatus } from "@prisma/client";
import { SpineTab } from "@/components/book/StatusTab";
import { RatingInput } from "@/components/book/RatingInput";

type BookCardProps = {
  href: string;
  title: string;
  author: string;
  coverUrl: string | null;
  status: ReadStatus;
  rating?: number | null;
};

export function BookCard({ href, title, author, coverUrl, status, rating }: BookCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border
        bg-surface transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md
        focus-visible:outline-none"
    >
      <SpineTab status={status} />
      <div className="relative aspect-[2/3] w-full bg-surface-raised">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt=""
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 15vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-3 text-center font-display text-sm text-ink-muted">
            {title}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug text-ink">
          {title}
        </h3>
        <p className="line-clamp-1 text-xs text-ink-muted">{author}</p>
        {typeof rating === "number" && rating > 0 && (
          <div className="mt-1">
            <RatingInput value={rating} readOnly size="sm" />
          </div>
        )}
      </div>
    </Link>
  );
}
