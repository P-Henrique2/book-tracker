"use client";

import { useState } from "react";

type RatingInputProps = {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  size?: "sm" | "md";
};

export function RatingInput({ value, onChange, readOnly = false, size = "md" }: RatingInputProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? value;
  const dimension = size === "sm" ? 16 : 22;

  if (readOnly) {
    return (
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${value} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} filled={star <= value} dimension={dimension} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-0.5"
      role="radiogroup"
      aria-label="Rating out of 5 stars"
      onMouseLeave={() => setHovered(null)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
          onMouseEnter={() => setHovered(star)}
          onFocus={() => setHovered(star)}
          onBlur={() => setHovered(null)}
          onClick={() => onChange?.(star)}
          className="rounded-sm p-0.5 transition-transform duration-100 hover:scale-110 focus-visible:outline-none"
        >
          <Star filled={star <= displayValue} dimension={dimension} />
        </button>
      ))}
    </div>
  );
}

function Star({ filled, dimension }: { filled: boolean; dimension: number }) {
  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill={filled ? "var(--color-accent)" : "none"}
      stroke="var(--color-accent)"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M12 2.5 15 9.2l7.3.6-5.5 4.8 1.7 7.1L12 17.9l-6.5 3.8 1.7-7.1L1.7 9.8l7.3-.6Z" />
    </svg>
  );
}
