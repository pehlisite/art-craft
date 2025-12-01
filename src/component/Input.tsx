import React, { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: 'rounded' | 'pill';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  variant = 'pill',
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  const variantClasses = {
    rounded: 'rounded-[var(--radius-md)]',
    pill: 'rounded-full',
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-2 ml-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-text-light">
            {leftIcon}
          </div>
        )}
        
        <input
          className={`
            input-premium
            ${variantClasses[variant]}
            ${leftIcon ? 'pl-14' : ''}
            ${rightIcon ? 'pr-14' : ''}
            ${error ? 'border-red-300 focus:border-red-400' : ''}
          `}
          {...props}
        />
        
        {rightIcon && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-text-light">
            {rightIcon}
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-xs text-red-400 mt-2 ml-2">{error}</p>
      )}
    </div>
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  className?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-2 ml-2">
          {label}
        </label>
      )}
      
      <textarea
        className={`
          w-full 
          px-6 py-4 
          bg-secondary 
          border-2 border-transparent 
          rounded-[var(--radius-lg)] 
          text-text-primary 
          placeholder:text-text-light 
          transition-all 
          duration-300 
          outline-none
          resize-none
          focus:border-accent 
          focus:bg-white
          focus:shadow-soft
          ${error ? 'border-red-300 focus:border-red-400' : ''}
        `}
        {...props}
      />
      
      {error && (
        <p className="text-xs text-red-400 mt-2 ml-2">{error}</p>
      )}
    </div>
  );
};

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  onSearch,
  className = '',
}) => {
  const [value, setValue] = useState('');

  const handleClear = () => {
    setValue('');
    onSearch?.('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(value);
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full ${className}`}>
      <div className="relative">
        {/* Search Icon */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-text-light">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="input-premium pl-14 pr-14"
        />

        {/* Clear Button */}
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-text-light hover:text-text-primary transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
};

export default Input;