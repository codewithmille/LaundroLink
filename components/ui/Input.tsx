import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-3 rounded-xl border bg-white text-gray-900 transition-all duration-200
          focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary
          ${error ? 'border-red-500 shadow-[0_0_0_1px_rgba(239,68,68,1)]' : 'border-gray-200'}
          ${className}
        `}
        {...props}
      />

      {error ? (
        <p className="text-xs text-red-500">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-muted">{helperText}</p>
      ) : null}
    </div>
  );
};

export default Input;
