/* ============================================================
 * INPUT COMPONENT
 * Constant border, outline focus ring, 16px minimum on mobile
 * Disabled: opacity + cursor:not-allowed + native attribute
 * ============================================================ */

'use client';

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      fullWidth = true,
      className,
      id,
      required,
      disabled,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className={cn('w-full', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--color-ink)] mb-2"
          >
            {label}
            {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          aria-required={required}
          className={cn(
            'w-full h-12 px-4 text-base',
            'bg-[var(--color-paper-1)] text-[var(--color-ink)]',
            'border border-[var(--color-neutral-2)]',
            'rounded-[var(--radius-md)]',
            'placeholder:text-[var(--color-neutral-3)]',
            'transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)]',
            'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]',
            'disabled:opacity-55 disabled:cursor-not-allowed',
            error && 'border-[var(--color-error)] focus-visible:ring-[var(--color-error)]',
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p id={hintId} className="mt-1.5 text-sm text-[var(--color-ink-muted)]" role="status">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/* ============================================================
 * TEXTAREA COMPONENT
 * ============================================================ */

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  fullWidth?: boolean;
  minHeight?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      hint,
      error,
      fullWidth = true,
      minHeight = 120,
      className,
      id,
      required,
      disabled,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`;
    const hintId = hint ? `${textareaId}-hint` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className={cn('w-full', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-[var(--color-ink)] mb-2"
          >
            {label}
            {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          aria-required={required}
          style={{ minHeight: `${minHeight}px` }}
          className={cn(
            'w-full px-4 py-3 text-base',
            'bg-[var(--color-paper-1)] text-[var(--color-ink)]',
            'border border-[var(--color-neutral-2)]',
            'rounded-[var(--radius-md)]',
            'placeholder:text-[var(--color-neutral-3)]',
            'resize-y',
            'transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)]',
            'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]',
            'disabled:opacity-55 disabled:cursor-not-allowed',
            error && 'border-[var(--color-error)] focus-visible:ring-[var(--color-error)]',
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p id={hintId} className="mt-1.5 text-sm text-[var(--color-ink-muted)]" role="status">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

/* ============================================================
 * SELECT COMPONENT
 * ============================================================ */

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  fullWidth?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      hint,
      error,
      fullWidth = true,
      options,
      placeholder,
      className,
      id,
      required,
      disabled,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const selectId = id || `select-${Math.random().toString(36).slice(2, 9)}`;
    const hintId = hint ? `${selectId}-hint` : undefined;
    const errorId = error ? `${selectId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className={cn('w-full', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-[var(--color-ink)] mb-2"
          >
            {label}
            {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          disabled={disabled}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          aria-required={required}
          className={cn(
            'w-full h-12 px-4 text-base appearance-none',
            'bg-[var(--color-paper-1)] text-[var(--color-ink)]',
            'border border-[var(--color-neutral-2)]',
            'rounded-[var(--radius-md)]',
            'transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)]',
            'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]',
            'disabled:opacity-55 disabled:cursor-not-allowed',
            error && 'border-[var(--color-error)] focus-visible:ring-[var(--color-error)]',
            'bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23737B86%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")] bg-no-repeat bg-[right_12px_center] pr-10',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {hint && !error && (
          <p id={hintId} className="mt-1.5 text-sm text-[var(--color-ink-muted)]" role="status">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

/* ============================================================
 * CHECKBOX COMPONENT
 * ============================================================ */

export interface CheckboxProps {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
  name: string;
  checked?: boolean;
  defaultChecked?: boolean;
  required?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  'aria-describedby'?: string;
}

export function Checkbox({
  label,
  hint,
  error,
  id,
  name,
  checked,
  defaultChecked = false,
  required,
  disabled,
  onChange,
  'aria-describedby': ariaDescribedBy,
}: CheckboxProps) {
  const checkboxId = id || `checkbox-${Math.random().toString(36).slice(2, 9)}`;
  const hintId = hint ? `${checkboxId}-hint` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const describedBy = [hintId, errorId, ariaDescribedBy].filter(Boolean).join(' ') || undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.checked);
  };

  return (
    <div className="flex items-start gap-3">
      <input
        type="checkbox"
        id={checkboxId}
        name={name}
        checked={checked}
        defaultChecked={defaultChecked}
        required={required}
        disabled={disabled}
        onChange={handleChange}
        aria-describedby={describedBy}
        aria-invalid={!!error}
        aria-required={required}
        className={cn(
          'mt-1 h-5 w-5 shrink-0',
          'rounded-[var(--radius-sm)]',
          'border-2 border-[var(--color-neutral-2)]',
          'bg-[var(--color-paper-1)]',
          'text-[var(--color-accent)]',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]',
          'disabled:opacity-55 disabled:cursor-not-allowed',
          'transition-colors duration-[var(--dur-short)]',
          error && 'border-[var(--color-error)]'
        )}
      />
      <div className="flex-1 min-w-0">
        <label
          htmlFor={checkboxId}
          className="text-sm text-[var(--color-ink)] leading-relaxed cursor-pointer"
        >
          {label}
          {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
        </label>
        {hint && !error && (
          <p id={hintId} className="mt-1 text-sm text-[var(--color-ink-muted)]" role="status">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="mt-1 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * FORM FIELD WRAPPER — For consistent spacing (F14: min-height 1lh for helper)
 * ============================================================ */

export interface FormFieldProps {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ label, hint, error, required, children, className }: FormFieldProps) {
  const fieldId = `field-${Math.random().toString(36).slice(2, 9)}`;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          className="block text-sm font-medium text-[var(--color-ink)] mb-2"
        >
          {label}
          {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <div>
        {React.Children.map(children, (child) =>
          React.isValidElement(child)
            ? React.cloneElement(child, {
                'aria-describedby': describedBy,
                'aria-invalid': !!error,
                'aria-required': required,
              })
            : child
        )}
      </div>
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-[var(--color-ink-muted)] min-h-[1lh]" role="status">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-[var(--color-error)] min-h-[1lh]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}