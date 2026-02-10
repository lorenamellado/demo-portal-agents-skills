import { forwardRef, type InputHTMLAttributes, useId } from 'react';

export type InputType = 'text' | 'email' | 'password';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  type?: InputType;
  error?: string;
  helperText?: string;
}

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  width: '100%',
};

const labelStyles: React.CSSProperties = {
  fontSize: '0.875rem',
  fontWeight: 500,
  color: '#374151',
};

const inputBaseStyles: React.CSSProperties = {
  padding: '0.5rem 0.75rem',
  fontSize: '0.875rem',
  borderRadius: '0.375rem',
  border: '1px solid #d1d5db',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
};

const inputErrorStyles: React.CSSProperties = {
  borderColor: '#dc2626',
};

const errorTextStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  color: '#dc2626',
  marginTop: '0.25rem',
};

const helperTextStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  color: '#6b7280',
  marginTop: '0.25rem',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, type = 'text', error, helperText, id: providedId, style, ...props }, ref) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const hasError = !!error;

    const inputStyles: React.CSSProperties = {
      ...inputBaseStyles,
      ...(hasError ? inputErrorStyles : {}),
      ...style,
    };

    return (
      <div style={containerStyles}>
        <label htmlFor={inputId} style={labelStyles}>
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          type={type}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          style={inputStyles}
          {...props}
        />
        {hasError && (
          <span id={errorId} role="alert" style={errorTextStyles}>
            {error}
          </span>
        )}
        {!hasError && helperText && (
          <span id={helperId} style={helperTextStyles}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
