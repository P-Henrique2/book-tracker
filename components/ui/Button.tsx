import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover disabled:hover:bg-primary",
  secondary:
    "bg-surface border border-border text-ink hover:bg-surface-raised disabled:hover:bg-surface",
  danger:
    "bg-danger text-white hover:bg-danger-hover disabled:hover:bg-danger",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-surface-raised disabled:hover:bg-transparent",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", loading, disabled, className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2
          text-sm font-medium transition-colors duration-150
          disabled:cursor-not-allowed disabled:opacity-55
          focus-visible:outline-none
          ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {loading && (
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
