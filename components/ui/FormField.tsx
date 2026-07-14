import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium text-ink">
          {label}
        </label>
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink
            placeholder:text-ink-muted transition-colors
            hover:border-ink-muted
            focus-visible:outline-none focus-visible:border-primary
            disabled:cursor-not-allowed disabled:opacity-55
            ${error ? "border-danger" : ""} ${className}`}
          {...props}
        />
        {error && (
          <p id={`${fieldId}-error`} className="text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FormField.displayName = "FormField";

type FormTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium text-ink">
          {label}
        </label>
        <textarea
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink
            placeholder:text-ink-muted transition-colors
            hover:border-ink-muted
            focus-visible:outline-none focus-visible:border-primary
            disabled:cursor-not-allowed disabled:opacity-55
            ${error ? "border-danger" : ""} ${className}`}
          {...props}
        />
        {error && (
          <p id={`${fieldId}-error`} className="text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FormTextarea.displayName = "FormTextarea";
