import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ 
  value,
  onChange,
  placeholder = 'Select option',
  className = '',
  children
}) => {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`w-full px-4 py-3 pr-10 border-2 border-gray-200 rounded-xl shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 appearance-none bg-white transition-all duration-300 hover:border-purple-300 hover:shadow-md ${className}`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {children}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5 pointer-events-none" />
    </div>
  );
};

export const SelectOption: React.FC<{ value: string; children: React.ReactNode }> = ({ value, children }) => {
  return <option value={value}>{children}</option>;
};