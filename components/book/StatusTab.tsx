import { ReadStatus } from "@prisma/client";

const statusConfig: Record<ReadStatus, { label: string; colorVar: string }> = {
  WANT_TO_READ: { label: "Want to read", colorVar: "var(--color-status-want)" },
  CURRENTLY_READING: { label: "Reading", colorVar: "var(--color-status-reading)" },
  READ: { label: "Read", colorVar: "var(--color-status-read)" },
};

export function StatusTab({ status }: { status: ReadStatus }) {
  const { label, colorVar } = statusConfig[status];

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-white"
      style={{ backgroundColor: colorVar }}
    >
      {label}
    </span>
  );
}

/* The literal "spine tab": a thin vertical bar rendered on the edge of a
book cover, colored by status — a nod to library shelf-tab labeling.*/

export function SpineTab({ status }: { status: ReadStatus }) {
  const { colorVar, label } = statusConfig[status];
  return (
    <div
      className="absolute left-0 top-3 h-8 w-1.5 rounded-r-sm"
      style={{ backgroundColor: colorVar }}
      role="img"
      aria-label={label}
    />
  );
}
