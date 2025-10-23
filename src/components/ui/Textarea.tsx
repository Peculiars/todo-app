import { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && <label className="form-label">{label}</label>}
      <textarea
        className={`form-textarea ${error ? 'form-input-error' : ''} ${className}`}
        {...props}
      />
      {error && <p className="form-error-text">{error}</p>}
    </div>
  );
}