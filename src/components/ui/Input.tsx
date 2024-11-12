import React from 'react';

interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  disabled?: boolean;
  min?: string | number;
  max?: string | number;
  step?: string | number;
}

export const Input: React.FC<InputProps> = ({ 
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 disabled:bg-gray-100 disabled:text-gray-500 transition-all duration-300 hover:border-purple-300 hover:shadow-md ${className}`}
      {...props}
    />
  );
};