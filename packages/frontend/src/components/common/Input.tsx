import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  name,
  error,
  className = '',
  fullWidth = true,
  ...props
}) => {
  const inputId = `input-${name}`;
  const widthClass = fullWidth ? 'w-full' : '';
  const errorClass = error ? 'border-red-500' : '';
  
  return (
    <div className={`mb-4 ${widthClass}`}>
      <label htmlFor={inputId} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        className={`input ${errorClass} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;