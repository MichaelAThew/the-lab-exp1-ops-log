import type { TextareaHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-secondary">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full px-3 py-2 bg-surface border border-border-default rounded-[--radius-sm]
            text-primary placeholder:text-muted
            focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/25
            transition-colors duration-200 resize-y min-h-[100px]
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-error/50' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <span className="text-xs text-error">{error}</span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
